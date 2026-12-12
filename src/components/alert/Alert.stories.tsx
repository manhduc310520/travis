// Docs page and examples: alert. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Alert } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/style"
import Demo1Source from "./demo/style.tsx?raw"
import Demo2 from "./demo/filled"
import Demo2Source from "./demo/filled.tsx?raw"
import Demo3 from "./demo/closable"
import Demo3Source from "./demo/closable.tsx?raw"
import Demo4 from "./demo/description"
import Demo4Source from "./demo/description.tsx?raw"
import Demo5 from "./demo/icon"
import Demo5Source from "./demo/icon.tsx?raw"
import Demo6 from "./demo/banner"
import Demo6Source from "./demo/banner.tsx?raw"
import Demo7 from "./demo/loop-banner"
import Demo7Source from "./demo/loop-banner.tsx?raw"
import Demo8 from "./demo/smooth-closed"
import Demo8Source from "./demo/smooth-closed.tsx?raw"
import Demo9 from "./demo/error-boundary"
import Demo9Source from "./demo/error-boundary.tsx?raw"
import Demo10 from "./demo/action"
import Demo10Source from "./demo/action.tsx?raw"
import Demo11 from "./demo/custom-title-alignment"
import Demo11Source from "./demo/custom-title-alignment.tsx?raw"
import Demo12 from "./demo/style-class"
import Demo12Source from "./demo/style-class.tsx?raw"
import Demo13 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"action":{"description":"Hành động của Alert"},"banner":{"description":"Có hiển thị dạng banner hay không"},"variant":{"description":"Biến thể style của Alert"},"classNames":{"description":"Tuỳ biến class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm"},"closable":{"description":"Cấu hình đóng"},"closeIcon":{"description":"(Chỉ hỗ trợ cấu hình chung) Icon đóng tuỳ biến"},"description":{"description":"Nội dung bổ sung của Alert"},"errorIcon":{"description":"(Chỉ hỗ trợ cấu hình chung) Icon lỗi tuỳ biến trong icon của Alert"},"icon":{"description":"Icon tuỳ biến, có hiệu lực khi `showIcon` là true"},"infoIcon":{"description":"(Chỉ hỗ trợ cấu hình chung) Icon thông tin tuỳ biến trong icon của Alert"},"showIcon":{"description":"Có hiển thị icon hay không","defaultValue":"false; ở chế độ banner mặc định là true"},"styles":{"description":"Tuỳ biến style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm"},"successIcon":{"description":"(Chỉ hỗ trợ cấu hình chung) Icon thành công tuỳ biến trong icon của Alert"},"title":{"description":"Nội dung của Alert"},"type":{"description":"Kiểu style của Alert, các lựa chọn: `success`, `info`, `warning`, `error`","defaultValue":"info; ở chế độ banner mặc định là warning"},"warningIcon":{"description":"(Chỉ hỗ trợ cấu hình chung) Icon cảnh báo tuỳ biến trong icon của Alert"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Hiển thị các thông báo cảnh báo cần được chú ý." : "Display warning messages that require attention."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi cần hiển thị thông báo cảnh báo cho người dùng.\n- Khi cần một vùng chứa tĩnh, tồn tại lâu và người dùng có thể đóng được.\n\n## Ví dụ" : "## When To Use\n\n- When you need to show alert messages to users.\n- When you need a persistent static container which is closable by user actions.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="alert-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng đơn giản nhất cho các thông báo ngắn." : "The simplest usage for short messages."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="alert-demo-style" title="More types" of={MoreTypes} code={Demo1Source}>
        <DocMarkdown>{vi ? "Alert có 4 loại: `success`, `info`, `warning`, `error`." : "There are 4 types of Alert: `success`, `info`, `warning`, `error`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="alert-demo-filled" title="Filled" of={Filled} code={Demo2Source}>
        <DocMarkdown>{vi ? "Ẩn viền bằng `variant=\"filled\"`." : "Hide the border with `variant=\"filled\"`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="alert-demo-closable" title="Closable" of={Closable} code={Demo3Source}>
        <DocMarkdown>{vi ? "Hiển thị nút đóng." : "To show close button."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="alert-demo-description" title="Description" of={Description} code={Demo4Source}>
        <DocMarkdown>{vi ? "Mô tả bổ sung cho thông báo của alert." : "Additional description for alert message."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="alert-demo-icon" title="Icon" of={Icon} code={Demo5Source}>
        <DocMarkdown>{vi ? "Một icon phù hợp giúp thông tin rõ ràng và thân thiện hơn." : "A relevant icon will make information clearer and more friendly."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="alert-demo-banner" title="Banner" of={Banner} code={Demo6Source}>
        <DocMarkdown>{vi ? "Hiển thị Alert dạng banner ở đầu trang." : "Display Alert as a banner at top of page."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="alert-demo-loop-banner" title="Loop Banner" of={LoopBanner} code={Demo7Source}>
        <DocMarkdown>{vi ? "Hiển thị banner chạy vòng bằng cách dùng cùng [react-text-loop-next](https://npmjs.com/package/react-text-loop-next) hoặc [react-fast-marquee](https://npmjs.com/package/react-fast-marquee)." : "Show a loop banner by using with [react-text-loop-next](https://npmjs.com/package/react-text-loop-next) or [react-fast-marquee](https://npmjs.com/package/react-fast-marquee)."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>react-fast-marquee</code></p>
      </DemoBox>
      <DemoBox id="alert-demo-smooth-closed" title="Smoothly Unmount" of={SmoothlyUnmount} code={Demo8Source}>
        <DocMarkdown>{vi ? "Gỡ Alert một cách mượt mà khi đóng." : "Smoothly unmount Alert upon close."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="alert-demo-error-boundary" title="ErrorBoundary" of={ErrorBoundary} code={Demo9Source}>
        <DocMarkdown>{vi ? "Component ErrorBoundary giúp xử lý lỗi dễ dàng hơn trong [React](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)." : "ErrorBoundary Component for making error handling easier in [React](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="alert-demo-action" title="Custom action" of={CustomAction} code={Demo10Source}>
        <DocMarkdown>{vi ? "Hành động tuỳ biến." : "Custom action."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="alert-demo-custom-title-alignment" title="Custom title alignment" of={CustomTitleAlignment} code={Demo11Source}>
        <DocMarkdown>{vi ? "Khi không đặt `description`, Alert căn giữa theo chiều dọc icon, nội dung, hành động và nút đóng như một nhóm. Thư viện không chuyển layout mặc định này sang `flex-start` với các độ lệch suy ra từ token, vì `styles` tuỳ biến có thể thay đổi cỡ chữ, chiều cao dòng hoặc kích thước hành động, khiến các độ lệch đó không còn khớp với style thực tế được render. Khi một tiêu đề xuống dòng và bạn muốn căn các phần tử đó theo dòng đầu tiên, hãy điều chỉnh chúng bằng `styles` semantic." : "When `description` is not set, Alert vertically centers the icon, content, action, and close button as a group. The library does not switch this default layout to `flex-start` with token-derived offsets because customized `styles` may change font size, line height, or action size, making those offsets no longer match the actual rendered styles. When a wrapping title should align those elements with the first line, adjust them with semantic `styles`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="alert-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo12Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong Alert bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Alert by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| action | Hành động của Alert | ReactNode | - | × |\n| banner | Có hiển thị dạng banner hay không | boolean | false | × |\n| variant | Biến thể style của Alert | `outlined` \\| `filled` | `outlined` | ✓ |\n| classNames | Tuỳ biến class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| closable | Cấu hình đóng | boolean \\| [ClosableType](#closabletype) & React.AriaAttributes | `false` | ✓ |\n| closeIcon | (Chỉ hỗ trợ cấu hình chung) Icon đóng tuỳ biến | ReactNode | - | ✓ |\n| description | Nội dung bổ sung của Alert | ReactNode | - | × |\n| errorIcon | (Chỉ hỗ trợ cấu hình chung) Icon lỗi tuỳ biến trong icon của Alert | ReactNode | - | ✓ |\n| icon | Icon tuỳ biến, có hiệu lực khi `showIcon` là true | ReactNode | - | × |\n| infoIcon | (Chỉ hỗ trợ cấu hình chung) Icon thông tin tuỳ biến trong icon của Alert | ReactNode | - | ✓ |\n| showIcon | Có hiển thị icon hay không | boolean | false; ở chế độ `banner` mặc định là true | × |\n| styles | Tuỳ biến style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| successIcon | (Chỉ hỗ trợ cấu hình chung) Icon thành công tuỳ biến trong icon của Alert | ReactNode | - | ✓ |\n| title | Nội dung của Alert | ReactNode | - | × |\n| type | Kiểu style của Alert, các lựa chọn: `success`, `info`, `warning`, `error` | string | `info`; ở chế độ `banner` mặc định là `warning` | × |\n| warningIcon | (Chỉ hỗ trợ cấu hình chung) Icon cảnh báo tuỳ biến trong icon của Alert | ReactNode | - | ✓ |\n\n### ClosableType\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| afterClose | Được gọi khi hiệu ứng đóng kết thúc | function | - |\n| closeIcon | Icon đóng tuỳ biến | ReactNode | - |\n| onClose | Hàm callback khi Alert được đóng | (e: MouseEvent) => void | - |\n\n### Alert.ErrorBoundary\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| description | Mô tả lỗi tuỳ biến để hiển thị | ReactNode | {{ error stack }} |\n| title | Tiêu đề lỗi tuỳ biến để hiển thị | ReactNode | {{ error }} |\n\n## Semantic DOM" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| action | The action of Alert | ReactNode | - | × |\n| banner | Whether to show as banner | boolean | false | × |\n| variant | Variant of Alert style | `outlined` \\| `filled` | `outlined` | ✓ |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| closable | The config of closable | boolean \\| [ClosableType](#closabletype) & React.AriaAttributes | `false` | ✓ |\n| closeIcon | (Only supports global configuration) Custom close icon | ReactNode | - | ✓ |\n| description | Additional content of Alert | ReactNode | - | × |\n| errorIcon | (Only supports global configuration) Custom error icon in Alert icon | ReactNode | - | ✓ |\n| icon | Custom icon, effective when `showIcon` is true | ReactNode | - | × |\n| infoIcon | (Only supports global configuration) Custom info icon in Alert icon | ReactNode | - | ✓ |\n| showIcon | Whether to show icon | boolean | false, in `banner` mode default is true | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| successIcon | (Only supports global configuration) Custom success icon in Alert icon | ReactNode | - | ✓ |\n| title | Content of Alert | ReactNode | - | × |\n| type | Type of Alert styles, options: `success`, `info`, `warning`, `error` | string | `info`, in `banner` mode default is `warning` | × |\n| warningIcon | (Only supports global configuration) Custom warning icon in Alert icon | ReactNode | - | ✓ |\n\n### ClosableType\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| afterClose | Called when close animation is finished | function | - |\n| closeIcon | Custom close icon | ReactNode | - |\n| onClose | Callback when Alert is closed | (e: MouseEvent) => void | - |\n\n### Alert.ErrorBoundary\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| description | Custom error description to show | ReactNode | {{ error stack }} |\n| title | Custom error title to show | ReactNode | {{ error }} |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo13 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Alert" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Feedback/Alert",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Hiển thị các thông báo cảnh báo cần được chú ý." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"title":"Saved successfully","type":"success","showIcon":true},
  argTypes: {"action":{"description":"The action of Alert","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"banner":{"description":"Whether to show as banner","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"variant":{"description":"Variant of Alert style","table":{"type":{"summary":"outlined | filled"},"defaultValue":{"summary":"outlined"}},"control":{"type":"select"},"options":["outlined","filled"]},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props }) => Record<SemanticDOM, string>"}},"control":false},"closable":{"description":"The config of closable","table":{"type":{"summary":"boolean | ClosableType & React.AriaAttributes"},"defaultValue":{"summary":"false"}},"control":false},"closeIcon":{"description":"(Only supports global configuration) Custom close icon","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"description":{"description":"Additional content of Alert","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"errorIcon":{"description":"(Only supports global configuration) Custom error icon in Alert icon","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"icon":{"description":"Custom icon, effective when `showIcon` is true","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"infoIcon":{"description":"(Only supports global configuration) Custom info icon in Alert icon","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"showIcon":{"description":"Whether to show icon","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false, in banner mode default is true"}},"control":{"type":"boolean"}},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props }) => Record<SemanticDOM, CSSProperties>"}},"control":false},"successIcon":{"description":"(Only supports global configuration) Custom success icon in Alert icon","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"title":{"description":"Content of Alert","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"type":{"description":"Type of Alert styles, options: `success`, `info`, `warning`, `error`","table":{"type":{"summary":"string"},"defaultValue":{"summary":"info, in banner mode default is warning"}},"control":{"type":"text"}},"warningIcon":{"description":"(Only supports global configuration) Custom warning icon in Alert icon","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}}},
  render: (args) => <Alert {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Alert, 'Alert']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Basic */
export const Basic: Story = {
  name: "Basic",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng đơn giản nhất cho các thông báo ngắn." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** More types */
export const MoreTypes: Story = {
  name: "More types",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Alert có 4 loại: `success`, `info`, `warning`, `error`." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Filled */
export const Filled: Story = {
  name: "Filled",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Ẩn viền bằng `variant=\"filled\"`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Closable */
export const Closable: Story = {
  name: "Closable",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị nút đóng." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Description */
export const Description: Story = {
  name: "Description",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Mô tả bổ sung cho thông báo của alert." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Icon */
export const Icon: Story = {
  name: "Icon",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Một icon phù hợp giúp thông tin rõ ràng và thân thiện hơn." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Banner */
export const Banner: Story = {
  name: "Banner",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị Alert dạng banner ở đầu trang." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Loop Banner */
export const LoopBanner: Story = {
  name: "Loop Banner",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị banner chạy vòng bằng cách dùng cùng [react-text-loop-next](https://npmjs.com/package/react-text-loop-next) hoặc [react-fast-marquee](https://npmjs.com/package/react-fast-marquee)." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Smoothly Unmount */
export const SmoothlyUnmount: Story = {
  name: "Smoothly Unmount",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Gỡ Alert một cách mượt mà khi đóng." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** ErrorBoundary */
export const ErrorBoundary: Story = {
  name: "ErrorBoundary",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Component ErrorBoundary giúp xử lý lỗi dễ dàng hơn trong [React](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Custom action */
export const CustomAction: Story = {
  name: "Custom action",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Hành động tuỳ biến." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Custom title alignment */
export const CustomTitleAlignment: Story = {
  name: "Custom title alignment",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Khi không đặt `description`, Alert căn giữa theo chiều dọc icon, nội dung, hành động và nút đóng như một nhóm. Thư viện không chuyển layout mặc định này sang `flex-start` với các độ lệch suy ra từ token, vì `styles` tuỳ biến có thể thay đổi cỡ chữ, chiều cao dòng hoặc kích thước hành động, khiến các độ lệch đó không còn khớp với style thực tế được render. Khi một tiêu đề xuống dòng và bạn muốn căn các phần tử đó theo dòng đầu tiên, hãy điều chỉnh chúng bằng `styles` semantic." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong Alert bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}
