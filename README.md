# WhatsApp Chat Analyzer for Message Counts and Reply Timing

**[Try the live demo →](https://onchainalpha.github.io/whatsapp-chat-analyzer/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Use a short fictional WhatsApp export to count messages and measure the gaps when the speaker changes. See how a long break affects the median.

![A six-message chat between two fictional people with participant bars and four speaker-change gaps](preview.png)

## Try it in your browser

The sample has six messages. One person writes twice in a row, so only four adjacent pairs switch speakers. The gaps are 2, 6, 4 and 20 minutes. The median is 5 minutes. Select **Exclude long breaks** to remove gaps above ten minutes. The median falls to 4 minutes, while message totals stay the same.

Each line uses `[HH:MM] Name: text` on a single day. Times must be in order. A malformed or out-of-order line is reported and interrupts the timing calculation, so the analyzer never measures across a skipped message. Identical names are treated as the same speaker.

Use only fictional text in the example format. A speaker change measures elapsed time between adjacent messages and cannot prove that one message answers another. This independent Wirebrain simulation uses fictional examples. It has no official affiliation with WhatsApp. It connects to no messaging account and sends no messages. Your edits stay in the page.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { analyzeChat, sampleChat } = require("./model.js");
const report = analyzeChat(sampleChat(), 10);
console.log(report.messages, report.gaps.length, report.median); // 6 3 4
```

[Download the demo](https://github.com/OnchainAlpha/whatsapp-chat-analyzer/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20whatsapp-chat-analyzer) to request access. Mention `whatsapp-chat-analyzer` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
