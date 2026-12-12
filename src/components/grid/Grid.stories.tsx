// Docs page and examples: grid. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/gutter"
import Demo1Source from "./demo/gutter.tsx?raw"
import Demo2 from "./demo/offset"
import Demo2Source from "./demo/offset.tsx?raw"
import Demo3 from "./demo/sort"
import Demo3Source from "./demo/sort.tsx?raw"
import Demo4 from "./demo/flex"
import Demo4Source from "./demo/flex.tsx?raw"
import Demo5 from "./demo/flex-align"
import Demo5Source from "./demo/flex-align.tsx?raw"
import Demo6 from "./demo/flex-order"
import Demo6Source from "./demo/flex-order.tsx?raw"
import Demo7 from "./demo/flex-stretch"
import Demo7Source from "./demo/flex-stretch.tsx?raw"
import Demo8 from "./demo/responsive"
import Demo8Source from "./demo/responsive.tsx?raw"
import Demo9 from "./demo/responsive-flex"
import Demo9Source from "./demo/responsive-flex.tsx?raw"
import Demo10 from "./demo/responsive-more"
import Demo10Source from "./demo/responsive-more.tsx?raw"
import Demo11 from "./demo/playground"
import Demo11Source from "./demo/playground.tsx?raw"
import Demo12 from "./demo/useBreakpoint"
import Demo12Source from "./demo/useBreakpoint.tsx?raw"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Hệ thống lưới 24 cột." : "24 Grids System."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Ý tưởng thiết kế\n\n<div class=\"grid-demo\">\n  \n</div>\n\nTrong hầu hết các tình huống nghiệp vụ, FABi CMS Design System cần giải quyết nhiều bài toán lưu trữ thông tin trong vùng thiết kế, vì vậy dựa trên hệ thống lưới 12 cột, chúng tôi chia vùng thiết kế thành 24 phần.\n\nChúng tôi gọi vùng đã chia là 'box'. Chúng tôi đề xuất tối đa bốn box và tối thiểu một box cho cách sắp xếp theo chiều ngang. Các box có tỷ lệ so với toàn màn hình như trong hình trên. Để đảm bảo mức độ dễ chịu thị giác cao, chúng tôi tuỳ chỉnh typography bên trong box dựa trên đơn vị box.\n\n## Tổng quan\n\nTrong hệ thống lưới, chúng tôi định nghĩa khung bên ngoài vùng thông tin dựa trên `row` và `column`, để đảm bảo mỗi vùng đều có cách sắp xếp ổn định.\n\nDưới đây là cái nhìn ngắn gọn về cách hoạt động:\n\n- Thiết lập một tập `column` (viết tắt col) trong không gian ngang được xác định bởi `row`.\n- Các phần tử nội dung của bạn nên được đặt trực tiếp trong `col`, và chỉ `col` mới được đặt trực tiếp trong `row`.\n- Hệ thống lưới cột dùng giá trị từ 1-24 để biểu thị số phần chiếm dụng. Ví dụ, có thể tạo ba cột có độ rộng bằng nhau bằng `<Col span={8} />`.\n- Nếu tổng số span của các `col` trong một `row` lớn hơn 24, thì các `col` bị tràn sẽ được xuống một dòng mới như một khối.\n\nHệ thống lưới của chúng tôi dựa trên bố cục Flex để các phần tử trong phần tử cha có thể căn chỉnh theo chiều ngang - trái, giữa, phải, dàn đều và phân tán. Hệ thống lưới cũng hỗ trợ căn chỉnh theo chiều dọc - căn trên, căn giữa theo chiều dọc, căn dưới. Bạn cũng có thể định nghĩa thứ tự các phần tử bằng `order`.\n\nLayout dùng lưới 24 cột để xác định độ rộng của từng \"box\", nhưng không bám cứng nhắc vào bố cục lưới.\n\n## Ví dụ" : "## Design concept\n\n<div class=\"grid-demo\">\n  \n</div>\n\nIn most business situations, FABi CMS Design System needs to solve a lot of information storage problems within the design area, so based on 12 Grids System, we divided the design area into 24 sections.\n\nWe name the divided area 'box'. We suggest four boxes for horizontal arrangement at most, one at least. Boxes are proportional to the entire screen as shown in the picture above. To ensure a high level of visual comfort, we customize the typography inside of the box based on the box unit.\n\n## Outline\n\nIn the grid system, we define the frame outside the information area based on `row` and `column`, to ensure that every area can have stable arrangement.\n\nFollowing is a brief look at how it works:\n\n- Establish a set of `column` in the horizontal space defined by `row` (abbreviated col).\n- Your content elements should be placed directly in the `col`, and only `col` should be placed directly in `row`.\n- The column grid system is a value of 1-24 to represent its range spans. For example, three columns of equal width can be created by `<Col span={8} />`.\n- If the sum of `col` spans in a `row` are more than 24, then the overflowing `col` as a whole will start a new line arrangement.\n\nOur grid systems base on Flex layout to allow the elements within the parent to be aligned horizontally - left, center, right, wide arrangement, and decentralized arrangement. The Grid system also supports vertical alignment - top aligned, vertically centered, bottom-aligned. You can also define the order of elements by using `order`.\n\nLayout uses a 24 grid layout to define the width of each \"box\", but does not rigidly adhere to the grid layout.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="grid-demo-basic" title="Basic Grid" of={BasicGrid} code={Demo0Source}>
        <DocMarkdown>{vi ? "Từ xếp chồng sang sắp xếp theo chiều ngang.\n\nBạn có thể tạo hệ thống lưới cơ bản bằng một bộ `Row` và `Col`, tất cả các cột (Col) phải được đặt trong `Row`." : "From the stack to the horizontal arrangement.\n\nYou can create a basic grid system by using a single set of `Row` and `Col` grid assembly, all of the columns (Col) must be placed in `Row`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="grid-demo-gutter" title="Grid Gutter" of={GridGutter} code={Demo1Source}>
        <DocMarkdown>{vi ? "Bạn có thể dùng thuộc tính `gutter` của `Row` làm khoảng cách giữa các ô lưới, chúng tôi khuyến nghị đặt là `(16 + 8n) px` (`n` là số tự nhiên).\n\nBạn có thể đặt thành một object như `{ xs: 8, sm: 16, md: 24, lg: 32 }` cho thiết kế responsive.\n\nBạn có thể dùng mảng để đặt khoảng cách theo chiều dọc, `[horizontal, vertical]` `[16, { xs: 8, sm: 16, md: 24, lg: 32 }]`.\n\nBạn có thể đặt `gutter` thành một [đơn vị CSS dạng chuỗi](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Values_and_Units), ví dụ: `px`, `rem`, `vw`, `vh` v.v." : "You can use the `gutter` property of `Row` as grid spacing, we recommend set it to `(16 + 8n) px` (`n` stands for natural number).\n\nYou can set it to a object like `{ xs: 8, sm: 16, md: 24, lg: 32 }` for responsive design.\n\nYou can use an array to set vertical spacing, `[horizontal, vertical]` `[16, { xs: 8, sm: 16, md: 24, lg: 32 }]`.\n\nYou can set `gutter` to a [string CSS units](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Values_and_Units), for example: `px`, `rem`, `vw`, `vh` etc."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="grid-demo-offset" title="Column offset" of={ColumnOffset} code={Demo2Source}>
        <DocMarkdown>{vi ? "`offset` có thể đẩy cột sang bên phải. Ví dụ, dùng `offset = {4}` để dịch phần tử sang phải bằng độ rộng bốn cột." : "`offset` can set the column to the right side. For example, using `offset = {4}` can set the element shifted to the right four columns width."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="grid-demo-sort" title="Grid sort" of={GridSort} code={Demo3Source}>
        <DocMarkdown>{vi ? "Bằng cách dùng class `push` và `pull`, bạn có thể dễ dàng thay đổi thứ tự cột." : "By using `push` and `pull` class you can easily change column order."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="grid-demo-flex" title="Typesetting" of={Typesetting} code={Demo4Source}>
        <DocMarkdown>{vi ? "Các phần tử con được bố trí theo giá trị `start`, `center`, `end`, `space-between`, `space-around` và `space-evenly`, được định nghĩa ở chế độ dàn trang của node cha." : "Child elements depending on the value of the `start`, `center`, `end`, `space-between`, `space-around` and `space-evenly`, which are defined in its parent node typesetting mode."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="grid-demo-flex-align" title="Alignment" of={Alignment} code={Demo5Source}>
        <DocMarkdown>{vi ? "Các phần tử con căn chỉnh theo chiều dọc." : "Child elements vertically aligned."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="grid-demo-flex-order" title="Order" of={Order} code={Demo6Source}>
        <DocMarkdown>{vi ? "Đổi thứ tự sắp xếp phần tử bằng `order`." : "To change the element sort by `order`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="grid-demo-flex-stretch" title="Flex Stretch" of={FlexStretch} code={Demo7Source}>
        <DocMarkdown>{vi ? "Col cung cấp prop `flex` để hỗ trợ lấp đầy phần còn lại." : "Col provides `flex` prop to support fill rest."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="grid-demo-responsive" title="Responsive" of={Responsive} code={Demo8Source}>
        <DocMarkdown>{vi ? "Tham khảo [thiết kế responsive](http://getbootstrap.com/css/#grid-media-queries) của Bootstrap, ở đây cài sẵn bảy kích thước: `xs` `sm` `md` `lg` `xl` `xxl` `xxxl`." : "Referring to the Bootstrap [responsive design](http://getbootstrap.com/css/#grid-media-queries), here preset seven dimensions: `xs` `sm` `md` `lg` `xl` `xxl` `xxxl`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="grid-demo-responsive-flex" title="Flex Responsive" of={FlexResponsive} code={Demo9Source}>
        <DocMarkdown>{vi ? "Hỗ trợ tỷ lệ flex responsive linh hoạt hơn nhiều, cần trình duyệt hỗ trợ CSS Variables." : "Support much more flexible responsive flex ratio, which requires CSS Variables supported by browser."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="grid-demo-responsive-more" title="More responsive" of={MoreResponsive} code={Demo10Source}>
        <DocMarkdown>{vi ? "Các thuộc tính `span` `pull` `push` `offset` `order` có thể được nhúng vào các thuộc tính `xs` `sm` `md` `lg` `xl` `xxl` để dùng, trong đó `xs={6}` tương đương với `xs={{span: 6}}`." : "`span` `pull` `push` `offset` `order` property can be embedded into `xs` `sm` `md` `lg` `xl` `xxl` properties to use, where `xs={6}` is equivalent to `xs={{span: 6}}`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="grid-demo-playground" title="Playground" of={Playground} code={Demo11Source}>
        <DocMarkdown>{vi ? "Một playground đơn giản cho số cột và gutter." : "A simple playground for column count and gutter."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="grid-demo-usebreakpoint" title="useBreakpoint Hook" of={UseBreakpointHook} code={Demo12Source}>
        <DocMarkdown>{vi ? "Dùng Hook `useBreakpoint` để có bố cục cá nhân hoá. `xs` chỉ có hiệu lực khi màn hình đạt độ rộng tối thiểu." : "Use `useBreakpoint` Hook provide personalized layout. `xs` only takes effect when the screen match the min width."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\nNếu component bố cục lưới của thư viện không đáp ứng nhu cầu của bạn, bạn có thể dùng các component bố cục xuất sắc của cộng đồng:\n\n- [react-flexbox-grid](https://roylee0704.github.io/react-flexbox-grid/)\n- [react-blocks](https://github.com/whoisandy/react-blocks/)\n\n### Row\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| align | Căn chỉnh theo chiều dọc | `top` \\| `middle` \\| `bottom` \\| `stretch` \\| `{[key in 'xs' \\| 'sm' \\| 'md' \\| 'lg' \\| 'xl' \\| 'xxl' \\| 'xxxl']: 'top' \\| 'middle' \\| 'bottom' \\| 'stretch'}` | `top` | × |\n| gutter | Khoảng cách giữa các ô lưới, có thể là một [đơn vị CSS dạng chuỗi](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Values_and_Units) hoặc một object như { xs: 8, sm: 16, md: 24}. Hoặc có thể dùng mảng để đặt đồng thời khoảng cách ngang và dọc `[horizontal, vertical]` | number \\| string \\| object \\| array | 0 | × |\n| justify | Cách sắp xếp theo chiều ngang | `start` \\| `end` \\| `center` \\| `space-around` \\| `space-between` \\| `space-evenly` \\| `{[key in 'xs' \\| 'sm' \\| 'md' \\| 'lg' \\| 'xl' \\| 'xxl' \\| 'xxxl']: 'start' \\| 'end' \\| 'center' \\| 'space-around' \\| 'space-between' \\| 'space-evenly'}` | `start` | × |\n| wrap | Tự động xuống dòng | boolean | true | × |\n\n### Col\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| flex | Style bố cục flex. Số tương ứng 'flex: n n auto', chuỗi được áp dụng trực tiếp (ví dụ chuỗi số thuần 'n' tương ứng 'flex: n 1 0') | string \\| number | - | × |\n| offset | Số ô mà Col bị đẩy lệch từ bên trái | number | 0 | × |\n| order | Thứ tự trong lưới | number | 0 | × |\n| pull | Số ô mà lưới bị dịch sang trái | number | 0 | × |\n| push | Số ô mà lưới bị dịch sang phải | number | 0 | × |\n| span | Số ô lưới chiếm dụng, 0 tương ứng với `display: none` | number | - | × |\n| xs | `screen < 576px` và cũng là thiết lập mặc định, có thể là giá trị `span` hoặc một object chứa các prop ở trên | number \\| object | - | × |\n| sm | `screen ≥ 576px`, có thể là giá trị `span` hoặc một object chứa các prop ở trên | number \\| object | - | × |\n| md | `screen ≥ 768px`, có thể là giá trị `span` hoặc một object chứa các prop ở trên | number \\| object | - | × |\n| lg | `screen ≥ 992px`, có thể là giá trị `span` hoặc một object chứa các prop ở trên | number \\| object | - | × |\n| xl | `screen ≥ 1200px`, có thể là giá trị `span` hoặc một object chứa các prop ở trên | number \\| object | - | × |\n| xxl | `screen ≥ 1600px`, có thể là giá trị `span` hoặc một object chứa các prop ở trên | number \\| object | - | × |\n| xxxl | `screen ≥ 1920px`, có thể là giá trị `span` hoặc một object chứa các prop ở trên | number \\| object | - | × |\n\nBạn có thể thay đổi giá trị breakpoint bằng cách tuỳ chỉnh `screen[XS|SM|MD|LG|XL|XXL|XXXL]` qua tuỳ chỉnh theme.\n\nCác breakpoint của lưới responsive tuân theo [quy tắc media query của BootStrap 4](https://getbootstrap.com/docs/4.0/layout/overview/#responsive-breakpoints) (không bao gồm `occasionally part`).\n\n## Design Token" : "## API\n\nIf the grid layout component of the library does not meet your needs, you can use the excellent layout components of the community:\n\n- [react-flexbox-grid](https://roylee0704.github.io/react-flexbox-grid/)\n- [react-blocks](https://github.com/whoisandy/react-blocks/)\n\n### Row\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| align | Vertical alignment | `top` \\| `middle` \\| `bottom` \\| `stretch` \\| `{[key in 'xs' \\| 'sm' \\| 'md' \\| 'lg' \\| 'xl' \\| 'xxl' \\| 'xxxl']: 'top' \\| 'middle' \\| 'bottom' \\| 'stretch'}` | `top` | × |\n| gutter | Spacing between grids, could be a [string CSS units](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Values_and_Units) or a object like { xs: 8, sm: 16, md: 24}. Or you can use array to make horizontal and vertical spacing work at the same time `[horizontal, vertical]` | number \\| string \\| object \\| array | 0 | × |\n| justify | Horizontal arrangement | `start` \\| `end` \\| `center` \\| `space-around` \\| `space-between` \\| `space-evenly` \\| `{[key in 'xs' \\| 'sm' \\| 'md' \\| 'lg' \\| 'xl' \\| 'xxl' \\| 'xxxl']: 'start' \\| 'end' \\| 'center' \\| 'space-around' \\| 'space-between' \\| 'space-evenly'}` | `start` | × |\n| wrap | Auto wrap line | boolean | true | × |\n\n### Col\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| flex | Flex layout style. Number for 'flex: n n auto', string is applied directly (e.g. pure number string 'n' for 'flex: n 1 0') | string \\| number | - | × |\n| offset | The number of cells to offset Col from the left | number | 0 | × |\n| order | Raster order | number | 0 | × |\n| pull | The number of cells that raster is moved to the left | number | 0 | × |\n| push | The number of cells that raster is moved to the right | number | 0 | × |\n| span | Raster number of cells to occupy, 0 corresponds to `display: none` | number | - | × |\n| xs | `screen < 576px` and also default setting, could be a `span` value or an object containing above props | number \\| object | - | × |\n| sm | `screen ≥ 576px`, could be a `span` value or an object containing above props | number \\| object | - | × |\n| md | `screen ≥ 768px`, could be a `span` value or an object containing above props | number \\| object | - | × |\n| lg | `screen ≥ 992px`, could be a `span` value or an object containing above props | number \\| object | - | × |\n| xl | `screen ≥ 1200px`, could be a `span` value or an object containing above props | number \\| object | - | × |\n| xxl | `screen ≥ 1600px`, could be a `span` value or an object containing above props | number \\| object | - | × |\n| xxxl | `screen ≥ 1920px`, could be a `span` value or an object containing above props | number \\| object | - | × |\n\nYou can modify breakpoint values by customizing `screen[XS|SM|MD|LG|XL|XXL|XXXL]` with theme customization.\n\nThe breakpoints of responsive grid follow [BootStrap 4 media queries rules](https://getbootstrap.com/docs/4.0/layout/overview/#responsive-breakpoints) (not including `occasionally part`).\n\n## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Grid" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Layout/Grid",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Hệ thống lưới 24 cột." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Basic Grid */
export const BasicGrid: Story = {
  name: "Basic Grid",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Từ xếp chồng sang sắp xếp theo chiều ngang.\n\nBạn có thể tạo hệ thống lưới cơ bản bằng một bộ `Row` và `Col`, tất cả các cột (Col) phải được đặt trong `Row`." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Grid Gutter */
export const GridGutter: Story = {
  name: "Grid Gutter",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể dùng thuộc tính `gutter` của `Row` làm khoảng cách giữa các ô lưới, chúng tôi khuyến nghị đặt là `(16 + 8n) px` (`n` là số tự nhiên).\n\nBạn có thể đặt thành một object như `{ xs: 8, sm: 16, md: 24, lg: 32 }` cho thiết kế responsive.\n\nBạn có thể dùng mảng để đặt khoảng cách theo chiều dọc, `[horizontal, vertical]` `[16, { xs: 8, sm: 16, md: 24, lg: 32 }]`.\n\nBạn có thể đặt `gutter` thành một [đơn vị CSS dạng chuỗi](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Values_and_Units), ví dụ: `px`, `rem`, `vw`, `vh` v.v." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Column offset */
export const ColumnOffset: Story = {
  name: "Column offset",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "`offset` có thể đẩy cột sang bên phải. Ví dụ, dùng `offset = {4}` để dịch phần tử sang phải bằng độ rộng bốn cột." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Grid sort */
export const GridSort: Story = {
  name: "Grid sort",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Bằng cách dùng class `push` và `pull`, bạn có thể dễ dàng thay đổi thứ tự cột." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Typesetting */
export const Typesetting: Story = {
  name: "Typesetting",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Các phần tử con được bố trí theo giá trị `start`, `center`, `end`, `space-between`, `space-around` và `space-evenly`, được định nghĩa ở chế độ dàn trang của node cha." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Alignment */
export const Alignment: Story = {
  name: "Alignment",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Các phần tử con căn chỉnh theo chiều dọc." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Order */
export const Order: Story = {
  name: "Order",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Đổi thứ tự sắp xếp phần tử bằng `order`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Flex Stretch */
export const FlexStretch: Story = {
  name: "Flex Stretch",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Col cung cấp prop `flex` để hỗ trợ lấp đầy phần còn lại." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Responsive */
export const Responsive: Story = {
  name: "Responsive",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Tham khảo [thiết kế responsive](http://getbootstrap.com/css/#grid-media-queries) của Bootstrap, ở đây cài sẵn bảy kích thước: `xs` `sm` `md` `lg` `xl` `xxl` `xxxl`." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Flex Responsive */
export const FlexResponsive: Story = {
  name: "Flex Responsive",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Hỗ trợ tỷ lệ flex responsive linh hoạt hơn nhiều, cần trình duyệt hỗ trợ CSS Variables." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** More responsive */
export const MoreResponsive: Story = {
  name: "More responsive",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Các thuộc tính `span` `pull` `push` `offset` `order` có thể được nhúng vào các thuộc tính `xs` `sm` `md` `lg` `xl` `xxl` để dùng, trong đó `xs={6}` tương đương với `xs={{span: 6}}`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Playground */
export const Playground: Story = {
  name: "Playground",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Một playground đơn giản cho số cột và gutter." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** useBreakpoint Hook */
export const UseBreakpointHook: Story = {
  name: "useBreakpoint Hook",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Dùng Hook `useBreakpoint` để có bố cục cá nhân hoá. `xs` chỉ có hiệu lực khi màn hình đạt độ rộng tối thiểu." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}
