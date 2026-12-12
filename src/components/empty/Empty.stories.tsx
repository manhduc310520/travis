// Docs page and examples: empty. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Empty } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/simple"
import Demo1Source from "./demo/simple.tsx?raw"
import Demo2 from "./demo/customize"
import Demo2Source from "./demo/customize.tsx?raw"
import Demo3 from "./demo/config-provider"
import Demo3Source from "./demo/config-provider.tsx?raw"
import Demo4 from "./demo/style-class"
import Demo4Source from "./demo/style-class.tsx?raw"
import Demo5 from "./demo/description"
import Demo5Source from "./demo/description.tsx?raw"
import Demo6 from "./demo/_semantic"

const css = "  .site-empty-buildIn-img {\n    background-repeat: no-repeat;\n    background-size: contain;\n  }\n  .site-empty-buildIn-simple {\n    width: 55px;\n    height: 35px;\n    background-image: url(\"mock-assets/illustration.svg\");\n  }\n  .site-empty-buildIn-default {\n    width: 121px;\n    height: 116px;\n    background-image: url(\"mock-assets/illustration.svg\");\n  }"

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"description":{"description":"Tuỳ chỉnh mô tả"},"image":{"description":"Tuỳ chỉnh hình ảnh. Nếu truyền string thì được coi là URL hình ảnh"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Placeholder cho trạng thái rỗng." : "Empty state placeholder."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi không có dữ liệu để hiển thị, dùng để đưa ra gợi ý thân thiện.\n- Hướng dẫn người dùng tạo một thứ gì đó trong tình huống hoàn toàn mới.\n\n## Ví dụ" : "## When To Use\n\n- When there is no data provided, display for friendly tips.\n- User tutorial to create something in fresh new situation.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="empty-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng đơn giản nhất." : "Simplest Usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="empty-demo-simple" title="Choose image" of={ChooseImage} code={Demo1Source}>
        <DocMarkdown>{vi ? "Bạn có thể chọn một kiểu `image` khác bằng cách đặt image thành `Empty.PRESENTED_IMAGE_SIMPLE`." : "You can choose another style of `image` by setting image to `Empty.PRESENTED_IMAGE_SIMPLE`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="empty-demo-customize" title="Customize" of={Customize} code={Demo2Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh nguồn hình ảnh, kích thước hình ảnh, mô tả và nội dung bổ sung." : "Customize image source, image size, description and extra content."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="empty-demo-config-provider" title="ConfigProvider" of={ConfigProvider} code={Demo3Source}>
        <DocMarkdown>{vi ? "Dùng ConfigProvider để đặt kiểu Empty chung." : "Use ConfigProvider set global Empty style."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="empty-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo4Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Empty bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Empty by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="empty-demo-description" title="No description" of={NoDescription} code={Demo5Source}>
        <DocMarkdown>{vi ? "Cách dùng đơn giản nhất, không có mô tả." : "Simplest Usage with no description."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{["## API\n\n", "```jsx\n<Empty>\n  <Button>Create</Button>\n</Empty>\n```", vi ? "\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| description | Tuỳ chỉnh mô tả | ReactNode | - | × |\n| image | Tuỳ chỉnh hình ảnh. Nếu truyền string thì được coi là URL hình ảnh | ReactNode | `Empty.PRESENTED_IMAGE_DEFAULT` | ✓ |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n## Hình ảnh có sẵn\n\n- Empty.PRESENTED_IMAGE_SIMPLE\n\n  <div class=\"site-empty-buildIn-img site-empty-buildIn-simple\"><div>\n\n- Empty.PRESENTED_IMAGE_DEFAULT\n\n  <div class=\"site-empty-buildIn-img site-empty-buildIn-default\"></div>\n\n## Semantic DOM" : "\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| description | Customize description | ReactNode | - | × |\n| image | Customize image. Will treat as image url when string provided | ReactNode | `Empty.PRESENTED_IMAGE_DEFAULT` | ✓ |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n## Built-in images\n\n- Empty.PRESENTED_IMAGE_SIMPLE\n\n  <div class=\"site-empty-buildIn-img site-empty-buildIn-simple\"><div>\n\n- Empty.PRESENTED_IMAGE_DEFAULT\n\n  <div class=\"site-empty-buildIn-img site-empty-buildIn-default\"></div>\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo6 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Empty" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Empty",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Placeholder cho trạng thái rỗng." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {},
  argTypes: {"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"description":{"description":"Customize description","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"image":{"description":"Customize image. Will treat as image url when string provided","table":{"type":{"summary":"ReactNode"},"defaultValue":{"summary":"Empty.PRESENTED_IMAGE_DEFAULT"}},"control":{"type":"text"}},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false}},
  render: (args) => <Empty {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Empty, 'Empty']]).get(el.type) ?? 'Component'),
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
      description: { story: "Cách dùng đơn giản nhất." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Choose image */
export const ChooseImage: Story = {
  name: "Choose image",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể chọn một kiểu `image` khác bằng cách đặt image thành `Empty.PRESENTED_IMAGE_SIMPLE`." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Customize */
export const Customize: Story = {
  name: "Customize",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh nguồn hình ảnh, kích thước hình ảnh, mô tả và nội dung bổ sung." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** ConfigProvider */
export const ConfigProvider: Story = {
  name: "ConfigProvider",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Dùng ConfigProvider để đặt kiểu Empty chung." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Empty bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** No description */
export const NoDescription: Story = {
  name: "No description",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng đơn giản nhất, không có mô tả." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}
