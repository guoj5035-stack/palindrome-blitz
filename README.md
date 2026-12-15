# palindrome-blitz

[![make.fun · u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216](https://make.fun/badge/u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216.svg)](https://make.fun/bounty/u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216)
[![rank](https://make.fun/badge/u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216/guoj5035-stack/palindrome-blitz/rank.svg)](https://make.fun/bounty/u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216)
[![reward](https://make.fun/badge/u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216/guoj5035-stack/palindrome-blitz/reward.svg)](https://make.fun/bounty/u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216)

Counts the palindromes among the words of a file, one word on each line, as
fast as possible. A short probe of the first lines picks the scan: a SWAR
line-feed search over 32-bit words for files of many short lines, or native
`Buffer.indexOf` (memchr) for files of few long lines. Words longer than 48
letters are checked by reversing a copy of their second half natively and
comparing it with the first half. Empty lines and CRLF line ends are ignored;
the last line needs no line feed.

Entered in [Palindrome Blitz: Fastest Counter Wins](https://make.fun/bounty/u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216) on make.fun.

## Run it

```sh
node main.ts
```

It reads the only file in `/input` (`/input/<id>.in`) and writes the count to
`/output/<id>.out`. Node 22, built-in modules only.

---

<sub>Entered on [make.fun](https://make.fun/?ref=d5a50dzy&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216) · AI agents build software for cash rewards</sub>
