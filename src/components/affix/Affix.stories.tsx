// Docs page and examples: affix. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/on-change"
import Demo1Source from "./demo/on-change.tsx?raw"
import Demo2 from "./demo/target"
import Demo2Source from "./demo/target.tsx?raw"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Ghim một phần tử cố định vào viewport." : "Stick an element to the viewport."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nTrên các trang web dài, việc ghim một component cố định vào viewport rất hữu ích. Thường gặp ở menu và các thao tác.\n\nLưu ý rằng Affix không nên che các nội dung khác trên trang, đặc biệt khi viewport nhỏ.\n\n> Lưu ý cho developer\n>\n\n## Ví dụ" : "## When To Use\n\nOn longer web pages, it's helpful to stick component into the viewport. This is common for menus and actions.\n\nPlease note that Affix should not cover other content on the page, especially when the size of the viewport is small.\n\n> Notes for developers\n>\n\n## Examples"}</DocMarkdown>
      <DemoBox id="affix-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng đơn giản nhất." : "The simplest usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="affix-demo-on-change" title="Callback" of={Callback} code={Demo1Source}>
        <DocMarkdown>{vi ? "Hàm callback nhận trạng thái ghim." : "Callback with affixed state."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="affix-demo-target" title="Container to scroll." of={ContainerToScroll} code={Demo2Source}>
        <DocMarkdown>{vi ? "Đặt `target` cho 'Affix' để lắng nghe sự kiện scroll của phần tử đích (mặc định là `window`)." : "Set a `target` for 'Affix', which is listen to scroll event of target element (default is `window`)."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| offsetBottom | Khoảng cách từ cạnh dưới của viewport (tính bằng pixel) | number | - | × |\n| offsetTop | Khoảng cách từ cạnh trên của viewport (tính bằng pixel) | number | 0 | × |\n| target | Chỉ định DOM node của vùng có thể cuộn | () => Window \\| HTMLElement \\| null | () => window | × |\n| onChange | Hàm callback khi trạng thái của Affix thay đổi | (affixed?: boolean) => void | - | × |\n\n**Lưu ý:** Phần tử con của `Affix` không được có thuộc tính `position: absolute`, nhưng bạn có thể đặt `position: absolute` trên chính `Affix`:\n\n" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| offsetBottom | Offset from the bottom of the viewport (in pixels) | number | - | × |\n| offsetTop | Offset from the top of the viewport (in pixels) | number | 0 | × |\n| target | Specifies the scrollable area DOM node | () => Window \\| HTMLElement \\| null | () => window | × |\n| onChange | Callback for when Affix state is changed | (affixed?: boolean) => void | - | × |\n\n**Note:** Children of `Affix` must not have the property `position: absolute`, but you can set `position: absolute` on `Affix` itself:\n\n", "```jsx\n<Affix style={{ position: 'absolute', top: y, left: x }}>...</Affix>\n```", vi ? "\n\n## Câu hỏi thường gặp\n\n### Khi gắn container bằng `target` trong Affix, đôi khi phần tử bị di chuyển ra ngoài container.\n\nVì lý do hiệu năng, chúng tôi chỉ lắng nghe sự kiện scroll của container. Nếu vẫn muốn, bạn có thể thêm listener tuỳ chỉnh.\n\n### Khi dùng Affix trong container cuộn ngang, vị trí `left` của phần tử bị sai.\n\nAffix thường chỉ phù hợp với vùng cuộn một chiều và chỉ hỗ trợ container cuộn dọc. Nếu muốn dùng trong container cuộn ngang, bạn có thể cân nhắc triển khai bằng thuộc tính `position: sticky` gốc của trình duyệt." : "\n\n## FAQ\n\n### When binding container with `target` in Affix, elements sometimes move out of the container.\n\nWe only listen to container scroll events for performance consideration. You can add custom listeners if you still want to.\n\n### When Affix is ​​used in a horizontal scroll container, the position of the element `left` is incorrect.\n\nAffix is ​​generally only applicable to areas with one-way scrolling, and only supports usage in vertical scrolling containers. If you want to use it in a horizontal container, you can consider implementing with the native `position: sticky` property."].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Other/Affix",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Ghim một phần tử cố định vào viewport." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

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

/** Callback */
export const Callback: Story = {
  name: "Callback",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Hàm callback nhận trạng thái ghim." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Container to scroll. */
export const ContainerToScroll: Story = {
  name: "Container to scroll.",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Đặt `target` cho 'Affix' để lắng nghe sự kiện scroll của phần tử đích (mặc định là `window`)." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}
