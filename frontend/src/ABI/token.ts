export const faucetTokenAbi = [
  // ===== Constructor =====
  "constructor()",

  // ===== Read Functions =====
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function MAX_SUPPLY() view returns (uint256)",
  "function CLAIM_AMOUNT() view returns (uint256)",
  "function COOLDOWN_TIME() view returns (uint256)",

  "function balanceOf(address account) view returns (uint256)",
  "function allowance(address owner, address spender) view returns (uint256)",

  "function owner() view returns (address)",
  "function lastClaimTime(address user) view returns (uint256)",
  "function getRemainingCooldown(address user) view returns (uint256)",

  // ===== Write Functions =====
  "function requestToken()",
  "function mint(address to, uint256 amount)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function transferFrom(address from, address to, uint256 amount) returns (bool)",
  "function approve(address spender, uint256 amount) returns (bool)",

  "function transferOwnership(address newOwner)",
  "function renounceOwnership()",

  // ===== Events =====
  "event Transfer(address indexed from, address indexed to, uint256 value)",
  "event Approval(address indexed owner, address indexed spender, uint256 value)",
  "event OwnershipTransferred(address indexed previousOwner, address indexed newOwner)",

  "event TokenRequested(address indexed user, uint256 amount)",
  "event TokensMinted(address indexed to, uint256 amount)",

  // ===== Errors =====
  "error ERC20InsufficientBalance(address sender, uint256 balance, uint256 needed)",
  "error ERC20InsufficientAllowance(address spender, uint256 allowance, uint256 needed)",
  "error ERC20InvalidSender(address sender)",
  "error ERC20InvalidReceiver(address receiver)",
  "error ERC20InvalidApprover(address approver)",
  "error ERC20InvalidSpender(address spender)",

  "error OwnableUnauthorizedAccount(address account)",
  "error OwnableInvalidOwner(address owner)"
] as const;