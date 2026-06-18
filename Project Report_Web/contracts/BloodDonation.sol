// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title BloodDonation
 * @dev Manages digital blood donation records and tracks the supply chain of blood bags.
 * Part of the "Blockchain for Managing and Securing Digital Blood Donation Records" research.
 */
contract BloodDonation {
    address public admin;

    struct BloodBag {
        string bagId;
        bytes32 donorHash;
        string bloodType;
        uint256 volume;
        uint256 timestamp;
        uint256 expiryDate;
        address currentOwner;
        string status; // Collected, Shared, Transfused, Expired
    }

    mapping(string => BloodBag) private bloodBags;
    string[] private allBagIds;

    event BloodBagRegistered(string bagId, string bloodType, address indexed owner);
    event OwnershipTransferred(string bagId, address indexed previousOwner, address indexed newOwner);
    event StatusUpdated(string bagId, string status);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Notice: Access restricted to Admin only");
        _;
    }

    modifier onlyOwner(string memory _bagId) {
        require(bloodBags[_bagId].currentOwner == msg.sender, "Notice: You do not own this blood bag");
        _;
    }

    constructor() {
        admin = msg.sender;
    }

    /**
     * @dev Registers a new blood bag on the blockchain ledger.
     * @param _bagId Unique identifier for the blood bag.
     * @param _donorHash Hashed identification of the donor (SHA-256) for anonymity.
     * @param _bloodType Blood type (O+, O-, A+, etc.).
     * @param _volume Volume of the blood bag in ml.
     * @param _lifespanDays Validity period of the blood bag (usually 42 days).
     */
    function registerBloodBag(
        string memory _bagId,
        bytes32 _donorHash,
        string memory _bloodType,
        uint256 _volume,
        uint256 _lifespanDays
    ) public {
        require(bytes(bloodBags[_bagId].bagId).length == 0, "Error: Blood bag ID already exists on chain");
        
        bloodBags[_bagId] = BloodBag({
            bagId: _bagId,
            donorHash: _donorHash,
            bloodType: _bloodType,
            volume: _volume,
            timestamp: block.timestamp,
            expiryDate: block.timestamp + (_lifespanDays * 1 days),
            currentOwner: msg.sender,
            status: "Collected"
        });
        allBagIds.push(_bagId);
        emit BloodBagRegistered(_bagId, _bloodType, msg.sender);
    }

    /**
     * @dev Transfers ownership of a blood bag (e.g., distributing from central stock to hospital).
     * @param _bagId Unique identifier for the blood bag.
     * @param _newOwner Address of the receiving medical facility.
     */
    function transferOwnership(string memory _bagId, address _newOwner) public onlyOwner(_bagId) {
        require(_newOwner != address(0), "Error: Invalid recipient address");
        require(block.timestamp <= bloodBags[_bagId].expiryDate, "Error: Blood bag has expired");
        
        address prevOwner = bloodBags[_bagId].currentOwner;
        bloodBags[_bagId].currentOwner = _newOwner;
        bloodBags[_bagId].status = "Shared";
        
        emit OwnershipTransferred(_bagId, prevOwner, _newOwner);
        emit StatusUpdated(_bagId, "Shared");
    }

    /**
     * @dev Updates the consumption/use status of a blood bag.
     * @param _bagId Unique identifier for the blood bag.
     * @param _newStatus New status (e.g., Transfused, Expired, Spent).
     */
    function updateStatus(string memory _bagId, string memory _newStatus) public onlyOwner(_bagId) {
        bloodBags[_bagId].status = _newStatus;
        emit StatusUpdated(_bagId, _newStatus);
    }

    /**
     * @dev Retrieves details of a specific blood bag.
     */
    function getBloodBag(string memory _bagId) public view returns (
        string memory bagId,
        bytes32 donorHash,
        string memory bloodType,
        uint256 volume,
        uint256 timestamp,
        uint256 expiryDate,
        address currentOwner,
        string memory status
    ) {
        BloodBag memory bag = bloodBags[_bagId];
        require(bytes(bag.bagId).length > 0, "Error: Blood bag information not found");
        return (
            bag.bagId,
            bag.donorHash,
            bag.bloodType,
            bag.volume,
            bag.timestamp,
            bag.expiryDate,
            bag.currentOwner,
            bag.status
        );
    }
}
