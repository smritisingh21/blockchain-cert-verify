// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CertificateRegistry {
    mapping(bytes32 => address) public ownerOf;

    event Registered(bytes32 indexed certHash, address indexed owner);

    function register(bytes32 certHash) external {
        ownerOf[certHash] = msg.sender;
        emit Registered(certHash, msg.sender);
    }

    function isRegistered(bytes32 certHash) external view returns (bool) {
        return ownerOf[certHash] != address(0);
    }
}
