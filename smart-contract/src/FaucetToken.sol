// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC20} from "openzeppelin-contracts/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "openzeppelin-contracts/contracts/access/Ownable.sol";

contract FaucetToken is ERC20, Ownable {
    uint256 public constant MAX_SUPPLY = 10_000_000 * 1e18;
    uint256 public constant CLAIM_AMOUNT = 100 * 1e18;
    uint256 public constant COOLDOWN_TIME = 24 hours;

    mapping(address => uint256) public lastClaimTime;

    event TokenRequested(address indexed user, uint256 amount);
    event TokensMinted(address indexed to, uint256 amount);

    constructor() ERC20("FaucetToken", "FCT") Ownable(msg.sender) {}

    function requestToken() external {
        require(
            block.timestamp >= lastClaimTime[msg.sender] + COOLDOWN_TIME || lastClaimTime[msg.sender] == 0,
            "FaucetToken: Cooldown period has not ended"
        );
        require(totalSupply() + CLAIM_AMOUNT <= MAX_SUPPLY, "FaucetToken: Max supply exceeded");

        lastClaimTime[msg.sender] = block.timestamp;
        _mint(msg.sender, CLAIM_AMOUNT);

        emit TokenRequested(msg.sender, CLAIM_AMOUNT);
    }

    function mint(address to, uint256 amount) external onlyOwner {
        require(totalSupply() + amount <= MAX_SUPPLY, "FaucetToken: Max supply exceeded");
        _mint(to, amount);
        emit TokensMinted(to, amount);
    }

    function getRemainingCooldown(address user) external view returns (uint256) {
        if (lastClaimTime[user] == 0) return 0;
        
        uint256 nextEligibleTime = lastClaimTime[user] + COOLDOWN_TIME;
        if (block.timestamp >= nextEligibleTime) {
            return 0;
        }
        return nextEligibleTime - block.timestamp;
    }
}
