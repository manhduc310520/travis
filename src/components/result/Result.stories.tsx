// Docs page and examples: result. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Result } from '@fabi/ui'
import Demo0 from "./demo/success"
import Demo0Source from "./demo/success.tsx?raw"
import Demo1 from "./demo/info"
import Demo1Source from "./demo/info.tsx?raw"
import Demo2 from "./demo/warning"
import Demo2Source from "./demo/warning.tsx?raw"
import Demo3 from "./demo/403"
import Demo3Source from "./demo/403.tsx?raw"
import Demo4 from "./demo/404"
import Demo4Source from "./demo/404.tsx?raw"
import Demo5 from "./demo/500"
import Demo5Source from "./demo/500.tsx?raw"
import Demo6 from "./demo/error"
import Demo6Source from "./demo/error.tsx?raw"
import Demo7 from "./demo/customIcon"
import Demo7Source from "./demo/customIcon.tsx?raw"
import Demo8 from "./demo/style-class"
import Demo8Source from "./demo/style-class.tsx?raw"
import Demo9 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function"},"extra":{"description":"Vùng thao tác"},"icon":{"description":"Icon tuỳ chỉnh"},"status":{"description":"Trạng thái kết quả, quyết định icon và màu sắc"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function"},"subTitle":{"description":"Tiêu đề phụ"},"title":{"description":"Tiêu đề"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Dùng để phản hồi kết quả xử lý của một chuỗi thao tác." : "Used to feedback the processing results of a series of operations."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nDùng khi các thao tác quan trọng cần thông báo kết quả xử lý cho người dùng và nội dung phản hồi khá phức tạp.\n\n## Ví dụ" : "## When To Use\n\nUse when important operations need to inform the user to process the results and the feedback is more complicated.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="result-demo-success" title="Success" of={Success} code={Demo0Source}>
        <DocMarkdown>{vi ? "Hiển thị kết quả thành công." : "Show successful results."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="result-demo-info" title="Info" of={Info} code={Demo1Source}>
        <DocMarkdown>{vi ? "Hiển thị kết quả xử lý." : "Show processing results."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="result-demo-warning" title="Warning" of={Warning} code={Demo2Source}>
        <DocMarkdown>{vi ? "Kết quả cảnh báo." : "The result of the warning."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="result-demo-403" title="403" of={Example403} code={Demo3Source}>
        <DocMarkdown>{vi ? "Bạn không có quyền truy cập trang này." : "you are not authorized to access this page."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="result-demo-404" title="404" of={Example404} code={Demo4Source}>
        <DocMarkdown>{vi ? "Trang bạn truy cập không tồn tại." : "The page you visited does not exist."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="result-demo-500" title="500" of={Example500} code={Demo5Source}>
        <DocMarkdown>{vi ? "Máy chủ đã xảy ra lỗi." : "Something went wrong on server."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="result-demo-error" title="Error" of={Error} code={Demo6Source}>
        <DocMarkdown>{vi ? "Phản hồi lỗi phức tạp." : "Complex error feedback."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="result-demo-customicon" title="Custom icon" of={CustomIcon} code={Demo7Source}>
        <DocMarkdown>{vi ? "Icon tuỳ chỉnh." : "Custom icon."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="result-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo8Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Result bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Result by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| extra | Vùng thao tác | ReactNode | - | × |\n| icon | Icon tuỳ chỉnh | ReactNode | - | × |\n| status | Trạng thái kết quả, quyết định icon và màu sắc | `success` \\| `error` \\| `info` \\| `warning` \\| `404` \\| `403` \\| `500` | `info` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| subTitle | Tiêu đề phụ | ReactNode | - | × |\n| title | Tiêu đề | ReactNode | - | × |\n\n## Semantic DOM" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| extra | Operating area | ReactNode | - | × |\n| icon | Custom back icon | ReactNode | - | × |\n| status | Result status, decide icons and colors | `success` \\| `error` \\| `info` \\| `warning` \\| `404` \\| `403` \\| `500` | `info` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| subTitle | The subTitle | ReactNode | - | × |\n| title | The title | ReactNode | - | × |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo9 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Result" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Feedback/Result",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Dùng để phản hồi kết quả xử lý của một chuỗi thao tác." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"status":"success","title":"Order placed","subTitle":"Order number 2017182818828182881"},
  argTypes: {"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props }) => Record<SemanticDOM, string>"}},"control":false},"extra":{"description":"Operating area","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"icon":{"description":"Custom back icon","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"status":{"description":"Result status, decide icons and colors","table":{"type":{"summary":"success | error | info | warning | 404 | 403 | 500"},"defaultValue":{"summary":"info"}},"control":{"type":"select"},"options":["success","error","info","warning","404","403","500"]},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props }) => Record<SemanticDOM, CSSProperties>"}},"control":false},"subTitle":{"description":"The subTitle","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"title":{"description":"The title","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}}},
  render: (args) => <Result {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Result, 'Result']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Success */
export const Success: Story = {
  name: "Success",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị kết quả thành công." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Info */
export const Info: Story = {
  name: "Info",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị kết quả xử lý." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Warning */
export const Warning: Story = {
  name: "Warning",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Kết quả cảnh báo." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** 403 */
export const Example403: Story = {
  name: "403",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Bạn không có quyền truy cập trang này." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** 404 */
export const Example404: Story = {
  name: "404",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Trang bạn truy cập không tồn tại." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** 500 */
export const Example500: Story = {
  name: "500",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Máy chủ đã xảy ra lỗi." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Error */
export const Error: Story = {
  name: "Error",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Phản hồi lỗi phức tạp." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Custom icon */
export const CustomIcon: Story = {
  name: "Custom icon",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Icon tuỳ chỉnh." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Result bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}
