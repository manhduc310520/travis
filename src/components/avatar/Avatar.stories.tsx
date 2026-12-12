// Docs page and examples: avatar. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Avatar } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/type"
import Demo1Source from "./demo/type.tsx?raw"
import Demo2 from "./demo/dynamic"
import Demo2Source from "./demo/dynamic.tsx?raw"
import Demo3 from "./demo/badge"
import Demo3Source from "./demo/badge.tsx?raw"
import Demo4 from "./demo/group"
import Demo4Source from "./demo/group.tsx?raw"
import Demo5 from "./demo/max-count"
import Demo5Source from "./demo/max-count.tsx?raw"
import Demo6 from "./demo/responsive"
import Demo6Source from "./demo/responsive.tsx?raw"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"alt":{"description":"Thuộc tính này định nghĩa văn bản thay thế mô tả hình ảnh"},"gap":{"description":"Khoảng cách đơn vị giữa hai bên trái và phải của avatar dạng chữ cái"},"icon":{"description":"Kiểu icon tuỳ chỉnh cho avatar dạng icon"},"shape":{"description":"Hình dạng của avatar"},"size":{"description":"Kích thước của avatar"},"src":{"description":"Địa chỉ của hình ảnh cho avatar dạng ảnh hoặc phần tử ảnh"},"srcSet":{"description":"Danh sách nguồn ảnh dùng cho các độ phân giải màn hình khác nhau"},"draggable":{"description":"Có cho phép kéo ảnh hay không"},"crossOrigin":{"description":"Các thuộc tính cài đặt CORS"},"onError":{"description":"Hàm xử lý khi ảnh tải lỗi, trả về false để ngăn hành vi fallback mặc định"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Dùng để đại diện cho người dùng hoặc đối tượng, hỗ trợ hiển thị hình ảnh, icon hoặc ký tự." : "Used to represent users or things, supporting the display of images, icons, or characters."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Ví dụ" : "## Examples"}</DocMarkdown>
      <DemoBox id="avatar-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Có ba kích thước và hai hình dạng." : "Three sizes and two shapes are available."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="avatar-demo-type" title="Type" of={Type} code={Demo1Source}>
        <DocMarkdown>{vi ? "Hỗ trợ hình ảnh, icon và chữ cái; hai loại avatar sau có thể tuỳ chỉnh màu chữ và màu nền." : "Image, Icon and letter are supported, and the latter two kinds of avatar can have custom colors and background colors."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="avatar-demo-dynamic" title="Autoset Font Size" of={AutosetFontSize} code={Demo2Source}>
        <DocMarkdown>{vi ? "Với Avatar dạng chữ cái, khi chữ quá dài không hiển thị hết, cỡ chữ có thể tự động điều chỉnh theo độ rộng của Avatar. Bạn cũng có thể dùng `gap` để đặt khoảng cách đơn vị giữa hai bên trái và phải." : "For letter type Avatar, when the letters are too long to display, the font size can be automatically adjusted according to the width of the Avatar. You can also use `gap` to set the unit distance between left and right sides."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="avatar-demo-badge" title="With Badge" of={WithBadge} code={Demo3Source}>
        <DocMarkdown>{vi ? "Thường dùng cho nhắc nhở và thông báo." : "Usually used for reminders and notifications."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="avatar-demo-group" title="Avatar.Group" of={AvatarGroup} code={Demo4Source}>
        <DocMarkdown>{vi ? "Hiển thị nhóm avatar." : "Avatar group display."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="avatar-demo-max-count" title="maxCount includes overflow" of={MaxCountIncludesOverflow} code={Demo5Source}>
        <DocMarkdown>{vi ? "Bọc `Avatar.Group` bằng HOC để thêm prop `overflowInFinal`. Khi bật, `max.count` biểu thị tổng số phần tử cần hiển thị và dành 1 vị trí cho chỉ báo phần tràn." : "Wrap `Avatar.Group` with HOC to add `overflowInFinal` prop. When enabled, `max.count` represents the total number of elements to display and reserves 1 slot for the overflow indicator."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>@rc-component/util</code></p>
      </DemoBox>
      <DemoBox id="avatar-demo-responsive" title="Responsive Size" of={ResponsiveSize} code={Demo6Source}>
        <DocMarkdown>{vi ? "Kích thước avatar có thể tự động điều chỉnh theo kích thước màn hình." : "Avatar size can be automatically adjusted based on the screen size."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Avatar\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| alt | Thuộc tính này định nghĩa văn bản thay thế mô tả hình ảnh | string | - | × |\n| gap | Khoảng cách đơn vị giữa hai bên trái và phải của avatar dạng chữ cái | number | 4 | × |\n| icon | Kiểu icon tuỳ chỉnh cho avatar dạng icon | ReactNode | - | × |\n| shape | Hình dạng của avatar | `circle` \\| `square` | `circle` | × |\n| size | Kích thước của avatar | number \\| `large` \\| `medium` \\| `small` \\| { xs: number, sm: number, ...} | `medium` | × |\n| src | Địa chỉ của hình ảnh cho avatar dạng ảnh hoặc phần tử ảnh | string \\| ReactNode | - | × |\n| srcSet | Danh sách nguồn ảnh dùng cho các độ phân giải màn hình khác nhau | string | - | × |\n| draggable | Có cho phép kéo ảnh hay không | boolean \\| `'true'` \\| `'false'` | true | × |\n| crossOrigin | Các thuộc tính cài đặt CORS | `'anonymous'` \\| `'use-credentials'` \\| `''` | - | × |\n| onError | Hàm xử lý khi ảnh tải lỗi, trả về false để ngăn hành vi fallback mặc định | () => boolean | - | × |\n\n> Mẹo: Bạn có thể đặt `icon` hoặc `children` làm fallback khi ảnh tải lỗi, với độ ưu tiên `icon` > `children`\n\n### Avatar.Group\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| max | Đặt các cấu hình liên quan đến số lượng hiển thị tối đa | `{ count?: number; style?: CSSProperties; popover?: PopoverProps }` | - |\n| size | Kích thước của avatar | number \\| `large` \\| `medium` \\| `small` \\| { xs: number, sm: number, ...} | `medium` |\n| shape | Hình dạng của avatar | `circle` \\| `square` | `circle` |\n\n## Design Token" : "## API\n\n### Avatar\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| alt | This attribute defines the alternative text describing the image | string | - | × |\n| gap | Letter type unit distance between left and right sides | number | 4 | × |\n| icon | Custom icon type for an icon avatar | ReactNode | - | × |\n| shape | The shape of avatar | `circle` \\| `square` | `circle` | × |\n| size | The size of the avatar | number \\| `large` \\| `medium` \\| `small` \\| { xs: number, sm: number, ...} | `medium` | × |\n| src | The address of the image for an image avatar or image element | string \\| ReactNode | - | × |\n| srcSet | A list of sources to use for different screen resolutions | string | - | × |\n| draggable | Whether the picture is allowed to be dragged | boolean \\| `'true'` \\| `'false'` | true | × |\n| crossOrigin | CORS settings attributes | `'anonymous'` \\| `'use-credentials'` \\| `''` | - | × |\n| onError | Handler when img load error, return false to prevent default fallback behavior | () => boolean | - | × |\n\n> Tip: You can set `icon` or `children` as the fallback for image load error, with the priority of `icon` > `children`\n\n### Avatar.Group\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| max | Set maximum display related configurations | `{ count?: number; style?: CSSProperties; popover?: PopoverProps }` | - |\n| size | The size of the avatar | number \\| `large` \\| `medium` \\| `small` \\| { xs: number, sm: number, ...} | `medium` |\n| shape | The shape of the avatar | `circle` \\| `square` | `circle` |\n\n## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Avatar" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Avatar",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Dùng để đại diện cho người dùng hoặc đối tượng, hỗ trợ hiển thị hình ảnh, icon hoặc ký tự." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"children":"U","size":"large","alt":"Avatar"},
  argTypes: {"alt":{"description":"This attribute defines the alternative text describing the image","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"gap":{"description":"Letter type unit distance between left and right sides","table":{"type":{"summary":"number"},"defaultValue":{"summary":"4"}},"control":{"type":"number"}},"icon":{"description":"Custom icon type for an icon avatar","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"shape":{"description":"The shape of avatar","table":{"type":{"summary":"circle | square"},"defaultValue":{"summary":"circle"}},"control":{"type":"select"},"options":["circle","square"]},"size":{"description":"The size of the avatar","table":{"type":{"summary":"number | large | medium | small | { xs: number, sm: number, ...}"},"defaultValue":{"summary":"medium"}},"control":{"type":"object"}},"src":{"description":"The address of the image for an image avatar or image element","table":{"type":{"summary":"string | ReactNode"}},"control":{"type":"text"}},"srcSet":{"description":"A list of sources to use for different screen resolutions","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"draggable":{"description":"Whether the picture is allowed to be dragged","table":{"type":{"summary":"boolean | 'true' | 'false'"},"defaultValue":{"summary":"true"}},"control":false},"crossOrigin":{"description":"CORS settings attributes","table":{"type":{"summary":"'anonymous' | 'use-credentials' | ''"}},"control":false},"onError":{"description":"Handler when img load error, return false to prevent default fallback behavior","table":{"type":{"summary":"() => boolean"}},"action":"onError"}},
  render: (args) => <Avatar {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Avatar, 'Avatar']]).get(el.type) ?? 'Component'),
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
      description: { story: "Có ba kích thước và hai hình dạng." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Type */
export const Type: Story = {
  name: "Type",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Hỗ trợ hình ảnh, icon và chữ cái; hai loại avatar sau có thể tuỳ chỉnh màu chữ và màu nền." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Autoset Font Size */
export const AutosetFontSize: Story = {
  name: "Autoset Font Size",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Với Avatar dạng chữ cái, khi chữ quá dài không hiển thị hết, cỡ chữ có thể tự động điều chỉnh theo độ rộng của Avatar. Bạn cũng có thể dùng `gap` để đặt khoảng cách đơn vị giữa hai bên trái và phải." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** With Badge */
export const WithBadge: Story = {
  name: "With Badge",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Thường dùng cho nhắc nhở và thông báo." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Avatar.Group */
export const AvatarGroup: Story = {
  name: "Avatar.Group",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị nhóm avatar." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** maxCount includes overflow */
export const MaxCountIncludesOverflow: Story = {
  name: "maxCount includes overflow",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Bọc `Avatar.Group` bằng HOC để thêm prop `overflowInFinal`. Khi bật, `max.count` biểu thị tổng số phần tử cần hiển thị và dành 1 vị trí cho chỉ báo phần tràn." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Responsive Size */
export const ResponsiveSize: Story = {
  name: "Responsive Size",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Kích thước avatar có thể tự động điều chỉnh theo kích thước màn hình." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}
