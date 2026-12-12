// Docs page and examples: border-beam. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/hover"
import Demo1Source from "./demo/hover.tsx?raw"
import Demo2 from "./demo/count"
import Demo2Source from "./demo/count.tsx?raw"
import Demo3 from "./demo/custom-container"
import Demo3Source from "./demo/custom-container.tsx?raw"
import Demo4 from "./demo/customized-color"
import Demo4Source from "./demo/customized-color.tsx?raw"
import Demo5 from "./demo/duration"
import Demo5Source from "./demo/duration.tsx?raw"
import Demo6 from "./demo/size"
import Demo6Source from "./demo/size.tsx?raw"
import Demo7 from "./demo/line-width"
import Demo7Source from "./demo/line-width.tsx?raw"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Component trang trí hiển thị một chùm sáng chuyển động dọc theo viền của container." : "Decorative component that renders a moving beam along a container border."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Dùng khi một container cần được nhấn mạnh thị giác mạnh hơn mà không gắn ngữ nghĩa trạng thái nghiệp vụ.\n- Phù hợp cho panel đăng nhập, card gợi ý, module AI và các khối CTA quan trọng.\n- Vì là hiệu ứng trang trí, nó không nên thay thế vòng focus, viền xác thực hoặc phản hồi trạng thái.\n\n## Ví dụ" : "## When To Use\n\n- Use when a container needs stronger visual emphasis without introducing business state semantics.\n- Suitable for login panels, recommendation cards, AI modules, and key CTA blocks.\n- As a decorative effect, it should not replace focus rings, validation borders, or status feedback.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="border-beam-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản. Bọc bất kỳ container nào bằng `BorderBeam` để thêm hiệu ứng chùm sáng trang trí chạy liên tục dọc theo viền." : "Basic usage. Wrap any container with `BorderBeam` to add a continuous decorative beam effect along its border."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="border-beam-demo-hover" title="Show on hover" of={ShowOnHover} code={Demo1Source}>
        <DocMarkdown>{vi ? "Mặc định ẩn chùm sáng viền, và chỉ hiện khi rê chuột lên container." : "Hide the border beam by default, and reveal it when hovering over the container."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="border-beam-demo-count" title="Multiple beams" of={MultipleBeams} code={Demo2Source}>
        <DocMarkdown>{vi ? "Dùng `count` để đặt số lượng chùm sáng. Nhiều chùm sáng được phân bố đều quanh viền container. Giá trị phải là số nguyên dương, mặc định là `1`." : "Use `count` to set the number of beams. Multiple beams are evenly distributed around the container border. It should be a positive integer, and the default value is `1`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="border-beam-demo-custom-container" title="Custom container" of={CustomContainer} code={Demo3Source}>
        <DocMarkdown>{vi ? "Container tuỳ chỉnh cũng có thể chứa `BorderBeam`. Lớp chùm sáng được chèn vào node con và định vị bằng `position: absolute` dọc theo cạnh container, vì vậy phần tử chứa cần cung cấp ngữ cảnh định vị. Trong hầu hết trường hợp, hãy đặt `position: relative`." : "A custom container can also host `BorderBeam`. The beam layer is inserted into the child node and positioned with `position: absolute` along the container edge, so the host element needs to provide a positioning context. In most cases, set `position: relative`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="border-beam-demo-customized-color" title="Gradients" of={Gradients} code={Demo4Source}>
        <DocMarkdown>{vi ? "Hiển thị sáu bảng màu chùm sáng dạng gradient và chuyển đổi giữa chúng." : "Display six gradient beam palettes and switch between them."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="border-beam-demo-duration" title="Duration" of={Duration} code={Demo5Source}>
        <DocMarkdown>{vi ? "Dùng `duration` để điều khiển số giây chùm sáng chạy hết một vòng. Mặc định là 6 giây." : "Use `duration` to control how many seconds the beam takes to complete one loop. The default is 6 seconds."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="border-beam-demo-size" title="Size" of={Size} code={Demo6Source}>
        <DocMarkdown>{vi ? "Dùng `size` để điều khiển kích thước đoạn chùm sáng nhìn thấy được. Mặc định là `100px`, và số được hiểu là pixel." : "Use `size` to control the size of the visible beam segment. The default is `100px`, and numbers are treated as pixels."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="border-beam-demo-line-width" title="Line width" of={LineWidth} code={Demo7Source}>
        <DocMarkdown>{vi ? "Dùng `lineWidth` để điều chỉnh độ rộng chùm sáng của từng BorderBeam. Giá trị mặc định là `1px`, và số được hiểu là pixel." : "Use `lineWidth` to adjust the beam width of an individual BorderBeam. The default value is `1px`, and numbers are treated as pixels."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### BorderBeam\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| children | Nội dung được trang trí | `ReactNode` | - | × |\n| color | Cấu hình màu chùm sáng. Hỗ trợ một chuỗi màu đơn hoặc các điểm dừng gradient. `percent` dùng khoảng đầu vào `0 ~ 100` và BorderBeam dành chỗ cho phần đuôi mờ dần trong suốt | `string \\| { color: string; percent: number }[]` | - | × |\n| count | Số lượng chùm sáng | number | 1 | × |\n| duration | Thời gian (giây) để chùm sáng chạy hết một vòng | number | 6 | × |\n| lineWidth | Độ rộng nét của chùm sáng. Số được hiểu là pixel | `number \\| string` | `1px` | × |\n| outset | Khoảng cách lớp chùm sáng nhô ra khỏi cạnh container. Đặt `0` cho container bị cắt (clipped) | `number \\| string` | - | × |\n| size | Kích thước đoạn chùm sáng nhìn thấy được. Số được hiểu là pixel | `number \\| string` | 100 | × |\n\n## Design Token" : "## API\n\n### BorderBeam\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| children | Decorated content | `ReactNode` | - | × |\n| color | Beam color configuration. Supports a single color string or gradient stops. `percent` uses the `0 ~ 100` input range and BorderBeam reserves tail space for the transparent fade | `string \\| { color: string; percent: number }[]` | - | × |\n| count | Number of beams | number | 1 | × |\n| duration | Time in seconds for the beam to complete one loop | number | 6 | × |\n| lineWidth | Width of the beam line. Numbers are treated as pixels | `number \\| string` | `1px` | × |\n| outset | Outset distance of the beam layer from the container edge. Set to `0` for clipped containers | `number \\| string` | - | × |\n| size | Size of the visible beam segment. Numbers are treated as pixels | `number \\| string` | 100 | × |\n\n## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="BorderBeam" /></div></DocUnstyled>
      <DocMarkdown>{vi ? "## Câu hỏi thường gặp\n\n### BorderBeam hoạt động thế nào khi bật giảm chuyển động (reduced motion)?\n\n`BorderBeam` coi chùm sáng là hiệu ứng trang trí. Khi `prefers-reduced-motion: reduce` được kích hoạt, hiệu ứng chùm sáng sẽ bị ẩn.\n\n### `percent` trong `color` có nghĩa là gì?\n\n`percent` biểu thị vị trí điểm dừng do bạn đặt và nhận giá trị từ `0` đến `100`. BorderBeam ánh xạ các điểm dừng đó vào đoạn chùm sáng nhìn thấy được và dành phần đuôi để mờ dần trong suốt, giúp phần đuôi chuyển động vẫn nhìn thấy được.\n\n### Giới hạn của `size`\n\n`BorderBeam` tạo chùm sáng bằng một lớp gradient hình vuông có độ dài cạnh là `size`. Lớp này chạy quanh viền container, và một mask chỉ để lộ những vùng chồng lên viền. `size` đặt độ dài cạnh, không phụ thuộc vào độ dài đường viền.\n\nDọc theo một cạnh ngang, lớp gradient nhô ra khoảng `size / 2` về mỗi phía của cạnh. Nếu `size` tiến gần hoặc vượt quá hai lần chiều cao lớp phủ mask, hình vuông có thể phủ cả cạnh trên và cạnh dưới. Hình học tương tự áp dụng cho chiều rộng khi chùm sáng chạy dọc theo cạnh dọc.\n\nHãy giữ `size` thấp hơn hẳn hai lần cạnh ngắn hơn của lớp phủ mask: `size < 2 × min(width, height)`. Lớp phủ mask thường có kích thước gần bằng container được trang trí, trong khi `outset` thay đổi kích thước của nó. Bo góc, `lineWidth` và các vùng trong suốt trong gradient cũng ảnh hưởng đến điểm mà sự chồng lấn trở nên nhìn thấy được.\n\n### Tại sao `BorderBeam` không hoạt động?\n\n`BorderBeam` cần xác định DOM node thực từ `children` và chèn lớp chùm sáng vào node đó. Hãy đảm bảo nội dung được bọc là một phần tử DOM gốc, hoặc một React component chuyển tiếp `ref` đúng cách đến một phần tử DOM. Nếu không, BorderBeam không thể tìm thấy container thực và không thể render chùm sáng.\n\nLớp chùm sáng được định vị bằng `position: absolute`, vì vậy DOM node được xác định cũng cần cung cấp ngữ cảnh định vị. Trong hầu hết trường hợp, hãy đặt `position: relative` cho phần tử được bọc. BorderBeam không kiểm tra hay tự vá style định vị của phần tử con giúp bạn.\n\nVì lý do hiệu năng, việc `children` có thể chứa chùm sáng hay không và thông tin định vị của nó được xác định trong lúc khởi tạo, và không được cập nhật liên tục khi cấu trúc phần tử con hoặc style định vị thay đổi về sau.\n\n### Làm sao để bo góc của chùm sáng khớp với container?\n\n`BorderBeam` render lớp chùm sáng như một phần tử con của container thực và kế thừa trực tiếp bo góc của nó qua `border-radius: inherit`. Với phần tử con là một container đơn như `Card`, chùm sáng tự động theo bo góc của container. Với cây phần tử con phức tạp hơn, hãy đảm bảo bo góc được đặt trên root container thực.\n\nBo góc được đồng bộ nhờ kế thừa CSS, không cần đọc hay đo đạc trong lúc khởi tạo. Các thay đổi về sau thông qua `className`, style responsive hoặc biến CSS sẽ tự động được lớp chùm sáng phản ánh." : "## FAQ\n\n### How does BorderBeam behave when reduced motion is enabled?\n\n`BorderBeam` treats the beam as a decorative effect. When `prefers-reduced-motion: reduce` is active, the beam effect is hidden.\n\n### What does `percent` mean in `color`?\n\n`percent` represents the authored stop position and accepts values from `0` to `100`. BorderBeam maps those stops into the visible beam segment and reserves the trailing area for transparent fade-out so the moving tail stays visible.\n\n### `size` limits\n\n`BorderBeam` creates the beam with a square gradient layer whose side length is `size`. The layer travels around the container border, and a mask exposes the areas where it overlaps the border. `size` sets the side length independently of the border path length.\n\nAlong a horizontal edge, the gradient layer extends about `size / 2` to either side of the edge. If `size` approaches or exceeds twice the mask overlay height, the square can cover both the top and bottom edges. The same geometry applies to the width while the beam travels along a vertical edge.\n\nKeep `size` well below twice the shorter side of the mask overlay: `size < 2 × min(width, height)`. The mask overlay is usually close in size to the decorated container, while `outset` changes its dimensions. Border radius, `lineWidth`, and transparent areas in the gradient also affect the point at which the overlap becomes visible.\n\n### Why is `BorderBeam` not working?\n\n`BorderBeam` needs to resolve the actual DOM node from `children` and insert the beam layer into that node. Make sure the wrapped content is a native DOM element, or a React component that correctly forwards its `ref` to a DOM element. Otherwise BorderBeam cannot locate the real container and the beam cannot be rendered.\n\nThe beam layer is positioned with `position: absolute`, so the resolved DOM node also needs to provide a positioning context. In most cases, set `position: relative` on the wrapped element. BorderBeam does not inspect or patch the child positioning style for you.\n\nFor performance reasons, whether `children` can host the beam and its positioning information are resolved during initialization, and are not continuously updated when the child structure or positioning styles change later.\n\n### How do I keep the beam radius aligned with my container?\n\n`BorderBeam` renders the beam layer as a child of the actual container and directly inherits its radius through `border-radius: inherit`. For a single-container child such as `Card`, the beam automatically follows the container radius. For more complex child trees, make sure the radius is set on the actual container root.\n\nThe radius stays in sync through CSS inheritance, without being read or measured during initialization. Later changes made through `className`, responsive styles, or CSS variables are automatically reflected by the beam layer."}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Other/BorderBeam",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Component trang trí hiển thị một chùm sáng chuyển động dọc theo viền của container." } },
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
      description: { story: "Cách dùng cơ bản. Bọc bất kỳ container nào bằng `BorderBeam` để thêm hiệu ứng chùm sáng trang trí chạy liên tục dọc theo viền." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Show on hover */
export const ShowOnHover: Story = {
  name: "Show on hover",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Mặc định ẩn chùm sáng viền, và chỉ hiện khi rê chuột lên container." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Multiple beams */
export const MultipleBeams: Story = {
  name: "Multiple beams",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Dùng `count` để đặt số lượng chùm sáng. Nhiều chùm sáng được phân bố đều quanh viền container. Giá trị phải là số nguyên dương, mặc định là `1`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Custom container */
export const CustomContainer: Story = {
  name: "Custom container",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Container tuỳ chỉnh cũng có thể chứa `BorderBeam`. Lớp chùm sáng được chèn vào node con và định vị bằng `position: absolute` dọc theo cạnh container, vì vậy phần tử chứa cần cung cấp ngữ cảnh định vị. Trong hầu hết trường hợp, hãy đặt `position: relative`." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Gradients */
export const Gradients: Story = {
  name: "Gradients",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị sáu bảng màu chùm sáng dạng gradient và chuyển đổi giữa chúng." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Duration */
export const Duration: Story = {
  name: "Duration",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Dùng `duration` để điều khiển số giây chùm sáng chạy hết một vòng. Mặc định là 6 giây." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Size */
export const Size: Story = {
  name: "Size",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Dùng `size` để điều khiển kích thước đoạn chùm sáng nhìn thấy được. Mặc định là `100px`, và số được hiểu là pixel." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Line width */
export const LineWidth: Story = {
  name: "Line width",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Dùng `lineWidth` để điều chỉnh độ rộng chùm sáng của từng BorderBeam. Giá trị mặc định là `1px`, và số được hiểu là pixel." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}
