# Two small regression checks

These scripts run the actual libraries on synthetic inputs. Each script exits 0 when the behavior matches the expectation and 1 on a mismatch. Neither script needs a browser, API key or network access once you have the packages.

## Reproduce the original behavior

Clone [this repository](https://github.com/kx-36/kx-36) and enter the `repro` directory, or download [shared-brush.mjs](shared-brush.mjs) and [csv-chunks.mjs](csv-chunks.mjs) into a new directory. Use Node.js 22 or newer. The two checks intentionally fail on the pinned versions. Run each command separately.

```sh
npm install --no-save --ignore-scripts vega-lite@6.5.0 papaparse@5.7.2
node shared-brush.mjs
node csv-chunks.mjs
```

The examples below use the files in this folder. Pass a trusted local build as an argument to check a different version. The tables record local runs on specific commits. Follow the pull request links for current review and release status.

## Vega-Lite

[Issue #9391](https://github.com/vega/vega-lite/issues/9391) · [Proposed fix #10033](https://github.com/vega/vega-lite/pull/10033) · [Run the four checks](shared-brush.mjs)

Two plots share a brush. The first uses `age`, the second uses `score`. Set the initial range only on the second plot. The resulting selection store should contain exactly one range for `score`, with `concat_1` as the originating view.

The check compiles four configurations. It compares the emitted store count, unit, field and bounds. With no initial range, the store stays empty. If both views supply a range, the first retains precedence.

| Compiler | Neither | First only | Both | Second only |
| --- | --- | --- | --- | --- |
| [64c38b5](https://github.com/vega/vega-lite/commit/64c38b5a350b63b0817b214baec57c5cc278156d) | Pass | Pass | Pass | Missing range |
| [0a79d74](https://github.com/kx-36/vega-lite/commit/0a79d74350c581cdea3ecbc3e7bd6a773a141d75) | Pass | Pass | Pass | Pass |

With a checkout of the compiler built via `npm run build`, point the check at the generated entry point.

```sh
node shared-brush.mjs /path/to/vega-lite/build/index.js
```

## Papa Parse

[Proposed fix #1259](https://github.com/mholt/PapaParse/pull/1259) · [Check every chunk size](csv-chunks.mjs)

A semicolon separates the two fields. A quoted value contains a newline. Changing how the text arrives should preserve both records and their values.

```csv
id;name
1;"A
B"
2;Lin
```

First the check parses the complete fixture and compares it to two explicit expected rows. Then it tries all 21 fixed chunk sizes for this 21-character string. At size 9, the first chunk contains the header and the first character of the next record. Counting that unfinished record while guessing delimiters changes the field count.

| Parser | Matching chunk sizes | Failing chunk sizes |
| --- | ---: | --- |
| [c2a4dc1](https://github.com/mholt/PapaParse/commit/c2a4dc1d00b894c362dc4687db11f28a6253df93) | 15/21 | 1, 2, 8, 9, 16, 17 |
| [01a73ea](https://github.com/kx-36/PapaParse/commit/01a73ea1de16e0999f2c6ea4f7a20f3f34531728) | 21/21 | None |

```sh
node csv-chunks.mjs /path/to/PapaParse/papaparse.js
```

The check fixes the newline at LF and uses the string streamer. File decoding, line-ending detection and arbitrary sequences of differently sized chunks are outside this example.

## 中文说明

在本目录用上面的命令安装指定版本，再分别执行两个脚本。旧版本出现 `FAIL` 与退出码 1 是预期结果。传入自己在本地构建的 JS 文件，可以复验不同版本的行为。只运行你信任的代码。

- [Vega-Lite](shared-brush.mjs) 检查两张图共享选区时，哪张图提供了初始范围。两张图使用不同的字段，因此只检查有没有选区还不够，还要检查字段名、视图和范围。
- [Papa Parse](csv-chunks.mjs) 先整段解析，再换 21 种固定分块大小。引号内的换行属于字段内容。即使第一块只多出下一行的一个字符，解析出的两行数据也应该相同。

结果对应表中标明的提交。合并和发版状态以各项目的 GitHub 页面为准。
