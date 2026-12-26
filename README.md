# Para Danmaku Lab

Reproduce a livestream overlay bug without opening a live room. This small ES module generates chat, gift, membership and highlighted-message events locally. The same seed and call sequence produce the same messages. Timer scheduling depends on the host.

## Run locally

Use Node.js 24. No install, account or network connection is needed after checkout.

```sh
node demo.mjs
node core.mjs
```

The demo prints four JSON events. The test compares 10,000 events from two generators, then checks invalid inputs, emoji length, timer restart, pause and unsubscribe.

```js
import { Simulator } from './index.js'

const sim = new Simulator(42)
const unsubscribe = sim.onMessage(event => console.log(event))
sim.send('chat', 'Moon', 'Hello!')
sim.send('gift')
unsubscribe()
```

Each event contains `id`, `kind`, `name` and `text`. IDs start at 1 per instance. Kinds are `chat`, `gift`, `guard` and `sc`. Calling `send()` with no arguments picks a synthetic event. Use `start(30)` for 30 events per minute (range 1–600) and `pause()` to stop the timer. Treat event strings as text when rendering them.

## 中文说明

用于离线测试弹幕渲染和直播插件。下载源码并解压，在本目录执行上面的两条命令即可查看示例和运行测试。默认种子为 42，使用相同种子及调用顺序可以复现消息序列。昵称和正文分别限制为 20 和 160 个 Unicode 码点。

本仓库仅包含模拟引擎、类型声明、示例和测试。消息均为模拟数据，无需连接真实直播平台。直接引用本地模块即可，未发布到 npm。

## License

See [LICENSE](LICENSE).
