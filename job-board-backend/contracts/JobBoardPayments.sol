// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract JobBoardPayments {
    address public owner;
    event JobPosted(address indexed employer, uint256 amount, string jobId);

    constructor() {
        owner = msg.sender;
    }

    function postJob(string memory jobId) public payable {
        require(msg.value > 0, "Payment required");
        emit JobPosted(msg.sender, msg.value, jobId);
    }

    function withdraw() public {
        require(msg.sender == owner, "Only owner");
        payable(owner).transfer(address(this).balance);
    }
}
