// Docs page and examples: qr-code. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { QRCode } from '@fabi/ui'
import Demo0 from "./demo/base"
import Demo0Source from "./demo/base.tsx?raw"
import Demo1 from "./demo/icon"
import Demo1Source from "./demo/icon.tsx?raw"
import Demo2 from "./demo/status"
import Demo2Source from "./demo/status.tsx?raw"
import Demo3 from "./demo/customStatusRender"
import Demo3Source from "./demo/customStatusRender.tsx?raw"
import Demo4 from "./demo/type"
import Demo4Source from "./demo/type.tsx?raw"
import Demo5 from "./demo/customSize"
import Demo5Source from "./demo/customSize.tsx?raw"
import Demo6 from "./demo/customColor"
import Demo6Source from "./demo/customColor.tsx?raw"
import Demo7 from "./demo/download"
import Demo7Source from "./demo/download.tsx?raw"
import Demo8 from "./demo/errorlevel"
import Demo8Source from "./demo/errorlevel.tsx?raw"
import Demo9 from "./demo/Popover"
import Demo9Source from "./demo/Popover.tsx?raw"
import Demo10 from "./demo/style-class"
import Demo10Source from "./demo/style-class.tsx?raw"
import Demo11 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"value":{"description":"Văn bản được quét"},"type":{"description":"Kiểu render"},"icon":{"description":"Đường dẫn ảnh được chèn vào (chỉ hỗ trợ link ảnh)"},"size":{"description":"Kích thước QRCode"},"iconSize":{"description":"Kích thước ảnh được chèn vào"},"color":{"description":"Màu của QRCode"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"bgColor":{"description":"Màu nền của QRCode"},"marginSize":{"description":"Kích thước vùng trống xung quanh (tính theo module). `0` nghĩa là không có lề"},"bordered":{"description":"Có viền hay không"},"errorLevel":{"description":"Mức sửa lỗi"},"boostLevel":{"description":"Nếu bật, mức sửa lỗi của kết quả có thể cao hơn mức sửa lỗi đã chỉ định"},"status":{"description":"Trạng thái của QRCode"},"statusRender":{"description":"Tuỳ chỉnh render trạng thái"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Component chuyển văn bản thành mã QR, hỗ trợ tuỳ chỉnh màu sắc và logo." : "Components that can convert text into QR codes, and support custom color and logo."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nDùng khi cần chuyển một đoạn văn bản thành mã QR.\n\n## Ví dụ" : "## When To Use\n\nUsed when the text needs to be converted into a QR Code.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="qr-code-demo-base" title="base" of={Base} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản." : "Basic Usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="qr-code-demo-icon" title="With Icon" of={WithIcon} code={Demo1Source}>
        <DocMarkdown>{vi ? "QRCode có icon." : "QRCode with Icon."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="qr-code-demo-status" title="other status" of={OtherStatus} code={Demo2Source}>
        <DocMarkdown>{vi ? "Trạng thái được điều khiển qua giá trị `status`, có bốn giá trị: `active`, `expired`, `loading`, `scanned`." : "The status can be controlled by the value `status`, four values ​​of `active`, `expired`, `loading`, `scanned` are provided."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="qr-code-demo-customstatusrender" title="custom status render" of={CustomStatusRender} code={Demo3Source}>
        <DocMarkdown>{vi ? "Bạn có thể điều khiển logic render của mã QR ở từng trạng thái thông qua giá trị `statusRender`." : "You can control the rendering logic of the QR code in different states through the value of `statusRender`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="qr-code-demo-type" title="Custom Render Type" of={CustomRenderType} code={Demo4Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh kết quả render bằng `type`, có hai tuỳ chọn `canvas` và `svg`." : "Customize the rendering results by `type`, provide options `canvas` and `svg`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="qr-code-demo-customsize" title="Custom Size" of={CustomSize} code={Demo5Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh kích thước." : "Custom Size."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="qr-code-demo-customcolor" title="Custom Color" of={CustomColor} code={Demo6Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh màu sắc." : "Custom Color."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="qr-code-demo-download" title="Download QRCode" of={DownloadQRCode} code={Demo7Source}>
        <DocMarkdown>{vi ? "Một cách để tải xuống QRCode." : "A way to download QRCode."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="qr-code-demo-errorlevel" title="Error Level" of={ErrorLevel} code={Demo8Source}>
        <DocMarkdown>{vi ? "Đặt mức sửa lỗi (Error Level)." : "set Error Level."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="qr-code-demo-popover" title="Advanced Usage" of={AdvancedUsage} code={Demo9Source}>
        <DocMarkdown>{vi ? "Dùng với Popover." : "With Popover."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="qr-code-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo10Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của QRCode bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of QRCode by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| :-- | :-- | :-- | :-- | --- |\n| value | Văn bản được quét | `string \\| string[]` | - | × |\n| type | Kiểu render | `canvas \\| svg` | `canvas` | × |\n| icon | Đường dẫn ảnh được chèn vào (chỉ hỗ trợ link ảnh) | string | - | × |\n| size | Kích thước QRCode | number | 160 | × |\n| iconSize | Kích thước ảnh được chèn vào | number \\| { width: number; height: number } | 40 | × |\n| color | Màu của QRCode | string | `#000` | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| bgColor | Màu nền của QRCode | string | `transparent` | × |\n| marginSize | Kích thước vùng trống xung quanh (tính theo module). `0` nghĩa là không có lề | number | `0` | × |\n| bordered | Có viền hay không | boolean | true | × |\n| errorLevel | Mức sửa lỗi | `'L' \\| 'M' \\| 'Q' \\| 'H'` | `M` | × |\n| boostLevel | Nếu bật, mức sửa lỗi của kết quả có thể cao hơn mức sửa lỗi đã chỉ định | `boolean` | true | × |\n| status | Trạng thái của QRCode | `active \\| expired \\| loading \\| scanned` | `active` | × |\n| statusRender | Tuỳ chỉnh render trạng thái | (info: StatusRenderInfo) => React.ReactNode | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n### StatusRenderInfo\n\n" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| :-- | :-- | :-- | :-- | --- |\n| value | scanned text | `string \\| string[]` | - | × |\n| type | render type | `canvas \\| svg` | `canvas` | × |\n| icon | include image url (only image link are supported) | string | - | × |\n| size | QRCode size | number | 160 | × |\n| iconSize | include image size | number \\| { width: number; height: number } | 40 | × |\n| color | QRCode Color | string | `#000` | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| bgColor | QRCode Background Color | string | `transparent` | × |\n| marginSize | Quiet zone size (in modules). `0` means no margin | number | `0` | × |\n| bordered | Whether has border style | boolean | true | × |\n| errorLevel | Error Code Level | `'L' \\| 'M' \\| 'Q' \\| 'H'` | `M` | × |\n| boostLevel | If enabled, the Error Correction Level of the result may be higher than the specified Error Correction Level | `boolean` | true | × |\n| status | QRCode status | `active \\| expired \\| loading \\| scanned` | `active` | × |\n| statusRender | custom status render | (info: StatusRenderInfo) => React.ReactNode | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n### StatusRenderInfo\n\n", "```typescript\ntype StatusRenderInfo = {\n  status: QRStatus;\n  locale: Locale['QRCode'];\n  onRefresh?: () => void;\n};\n```", "\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo11 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="QRCode" /></div></DocUnstyled>
      <DocMarkdown>{vi ? "## Câu hỏi thường gặp\n\n### Về ErrorLevel của QRCode\n\nErrorLevel nghĩa là mã QR vẫn có thể quét bình thường sau khi bị che khuất, và diện tích tối đa có thể bị che chính là tỷ lệ sửa lỗi.\n\nThông thường mã QR chia thành 4 mức sửa lỗi: mức `L` sửa được khoảng `7%` lỗi, mức `M` sửa được khoảng `15%` lỗi, mức `Q` sửa được khoảng `25%` lỗi và mức `H` sửa được khoảng `30%` lỗi. Khi nội dung mã hoá trong mã QR mang ít thông tin, nói cách khác là khi link ngắn, thì dù đặt mức sửa lỗi khác nhau, hình ảnh được tạo ra cũng không thay đổi.\n\n> Để biết thêm thông tin, xem: [https://www.qrcode.com/en/about/error_correction](https://www.qrcode.com/en/about/error_correction.html)\n\n### ⚠️⚠️⚠️ Không quét được mã QR?\n\nNếu không quét được mã QR để nhận diện, có thể do địa chỉ link quá dài khiến các điểm ảnh quá dày đặc.\n\nBạn có thể cấu hình mã QR lớn hơn thông qua size, hoặc rút gọn link bằng các dịch vụ link ngắn." : "## FAQ\n\n### About QRCode ErrorLevel\n\nThe ErrorLevel means that the QR code can be scanned normally after being blocked, and the maximum area that can be blocked is the error correction rate.\n\nGenerally, the QR code is divided into 4 error correction levels: Level `L` can correct about `7%` errors, Level `M` can correct about `15%` errors, Level `Q` can correct about `25%` errors, and Level `H` can correct about `30%` errors. When the content encoding of the QR code carries less information, in other words, when the value link is short, set different error correction levels, and the generated image will not change.\n\n> For more information, see the: [https://www.qrcode.com/en/about/error_correction](https://www.qrcode.com/en/about/error_correction.html)\n\n### ⚠️⚠️⚠️ Cannot scan the QR code?\n\nIf the QR code cannot be scanned for identification, it may be because the link address is too long, which leads to too dense pixels.\n\nYou can configure the QR code to be larger through size, or shorten the link through short link services."}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Display/QRCode",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Component chuyển văn bản thành mã QR, hỗ trợ tuỳ chỉnh màu sắc và logo." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"value":"https://example.com","aria-label":"QR code"},
  argTypes: {"value":{"description":"scanned text","table":{"type":{"summary":"string | string[]"}},"control":{"type":"object"}},"type":{"description":"render type","table":{"type":{"summary":"canvas | svg"},"defaultValue":{"summary":"canvas"}},"control":false},"icon":{"description":"include image url (only image link are supported)","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"size":{"description":"QRCode size","table":{"type":{"summary":"number"},"defaultValue":{"summary":"160"}},"control":{"type":"number"}},"iconSize":{"description":"include image size","table":{"type":{"summary":"number | { width: number; height: number }"},"defaultValue":{"summary":"40"}},"control":{"type":"object"}},"color":{"description":"QRCode Color","table":{"type":{"summary":"string"},"defaultValue":{"summary":"#000"}},"control":{"type":"text"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"bgColor":{"description":"QRCode Background Color","table":{"type":{"summary":"string"},"defaultValue":{"summary":"transparent"}},"control":{"type":"text"}},"marginSize":{"description":"Quiet zone size (in modules). `0` means no margin","table":{"type":{"summary":"number"},"defaultValue":{"summary":"0"}},"control":{"type":"number"}},"bordered":{"description":"Whether has border style","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"errorLevel":{"description":"Error Code Level","table":{"type":{"summary":"'L' | 'M' | 'Q' | 'H'"},"defaultValue":{"summary":"M"}},"control":false},"boostLevel":{"description":"If enabled, the Error Correction Level of the result may be higher than the specified Error Correction Level","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"status":{"description":"QRCode status","table":{"type":{"summary":"active | expired | loading | scanned"},"defaultValue":{"summary":"active"}},"control":false},"statusRender":{"description":"custom status render","table":{"type":{"summary":"(info: StatusRenderInfo) => React.ReactNode"}},"control":false},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false}},
  render: (args) => <QRCode {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[QRCode, 'QRCode']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** base */
export const Base: Story = {
  name: "base",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng cơ bản." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** With Icon */
export const WithIcon: Story = {
  name: "With Icon",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "QRCode có icon." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** other status */
export const OtherStatus: Story = {
  name: "other status",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Trạng thái được điều khiển qua giá trị `status`, có bốn giá trị: `active`, `expired`, `loading`, `scanned`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** custom status render */
export const CustomStatusRender: Story = {
  name: "custom status render",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể điều khiển logic render của mã QR ở từng trạng thái thông qua giá trị `statusRender`." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Custom Render Type */
export const CustomRenderType: Story = {
  name: "Custom Render Type",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh kết quả render bằng `type`, có hai tuỳ chọn `canvas` và `svg`." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Custom Size */
export const CustomSize: Story = {
  name: "Custom Size",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh kích thước." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Custom Color */
export const CustomColor: Story = {
  name: "Custom Color",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh màu sắc." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Download QRCode */
export const DownloadQRCode: Story = {
  name: "Download QRCode",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Một cách để tải xuống QRCode." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Error Level */
export const ErrorLevel: Story = {
  name: "Error Level",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Đặt mức sửa lỗi (Error Level)." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Advanced Usage */
export const AdvancedUsage: Story = {
  name: "Advanced Usage",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Dùng với Popover." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của QRCode bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}
