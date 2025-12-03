//SPDX-License-Identifier: MIT

pragma solidity ^0.8.0;

contract SimpleStorage {
    uint256 public favNumber;

    event NumberUpdated(
        uint256 indexed oldNumber,
        uint256 indexed newNumber,
        uint256 currentNumber,
        address updater
    );

    function addNumber(uint256 _favNumber) public {
        uint256 oldNumber = favNumber;
        favNumber = _favNumber + oldNumber;
        emit NumberUpdated(oldNumber, _favNumber, favNumber, msg.sender);
    }
}
