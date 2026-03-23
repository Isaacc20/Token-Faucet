// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {FaucetToken} from "../src/FaucetToken.sol";

contract FaucetTokenTest is Test {
    FaucetToken public token;
    address public owner = address(1);
    address public user1 = address(2);
    address public user2 = address(3);

    function setUp() public {
        vm.prank(owner);
        token = new FaucetToken();
    }

    function test_RequestToken_Success() public {
        vm.prank(user1);
        token.requestToken();

        assertEq(token.balanceOf(user1), 100 * 1e18);
        assertEq(token.lastClaimTime(user1), block.timestamp);
    }

    function test_RequestToken_RevertCooldown() public {
        vm.prank(user1);
        token.requestToken();

        // Trying immediately again should fail
        vm.prank(user1);
        vm.expectRevert("FaucetToken: Cooldown period has not ended");
        token.requestToken();
    }

    function test_RequestToken_CooldownResetsProperly() public {
        vm.prank(user1);
        token.requestToken();

        // Fast forward less than 24 hours
        vm.warp(block.timestamp + 23 hours);
        
        vm.prank(user1);
        vm.expectRevert("FaucetToken: Cooldown period has not ended");
        token.requestToken();

        // Fast forward past 24 hours
        vm.warp(block.timestamp + 1 hours + 1);

        vm.prank(user1);
        token.requestToken();

        assertEq(token.balanceOf(user1), 200 * 1e18);
    }

    function test_GetRemainingCooldown() public {
        assertEq(token.getRemainingCooldown(user1), 0);

        vm.prank(user1);
        token.requestToken();

        assertEq(token.getRemainingCooldown(user1), 24 hours);

        vm.warp(block.timestamp + 10 hours);
        assertEq(token.getRemainingCooldown(user1), 14 hours);

        vm.warp(block.timestamp + 15 hours); // total 25 hours passed
        assertEq(token.getRemainingCooldown(user1), 0);
    }

    function test_Mint_OnlyOwner() public {
        vm.prank(user1);
        vm.expectRevert();
        token.mint(user2, 1000 * 1e18);
    }

    function test_Mint_Success() public {
        vm.prank(owner);
        token.mint(user1, 1000 * 1e18);
        assertEq(token.balanceOf(user1), 1000 * 1e18);
    }

    function test_Mint_RevertMaxSupply() public {
        uint256 maxSupply = token.MAX_SUPPLY();
        
        vm.prank(owner);
        vm.expectRevert("FaucetToken: Max supply exceeded");
        token.mint(user1, maxSupply + 1);
    }

    function test_RequestToken_RevertMaxSupply() public {
        uint256 maxSupply = token.MAX_SUPPLY();
        
        // Mint almost max supply
        vm.prank(owner);
        token.mint(user2, maxSupply - (99 * 1e18));

        // Requesting 100 tokens should exceed max supply
        vm.prank(user1);
        vm.expectRevert("FaucetToken: Max supply exceeded");
        token.requestToken();
    }
}
