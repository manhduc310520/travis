// Docs page and examples: layout. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/top"
import Demo1Source from "./demo/top.tsx?raw"
import Demo2 from "./demo/top-side"
import Demo2Source from "./demo/top-side.tsx?raw"
import Demo3 from "./demo/top-side-2"
import Demo3Source from "./demo/top-side-2.tsx?raw"
import Demo4 from "./demo/side"
import Demo4Source from "./demo/side.tsx?raw"
import Demo5 from "./demo/custom-trigger"
import Demo5Source from "./demo/custom-trigger.tsx?raw"
import Demo6 from "./demo/collapsible-overlay"
import Demo6Source from "./demo/collapsible-overlay.tsx?raw"
import Demo7 from "./demo/responsive"
import Demo7Source from "./demo/responsive.tsx?raw"
import Demo8 from "./demo/fixed"
import Demo8Source from "./demo/fixed.tsx?raw"
import Demo9 from "./demo/fixed-sider"
import Demo9Source from "./demo/fixed-sider.tsx?raw"
import Demo10 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Xử lý bố cục tổng thể của một trang." : "Handling the overall layout of a page."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Quy chuẩn\n\n### Kích thước\n\nĐiều hướng cấp một được căn trái, gần logo, còn menu phụ được căn phải.\n\n- Điều hướng trên cùng: chiều cao của điều hướng cấp một là `64px`, cấp hai là `48px`.\n- Điều hướng trên cùng (cho landing page): chiều cao của điều hướng cấp một là `80px`, cấp hai là `56px`.\n- Công thức tính điều hướng trên cùng: `48+8n`.\n- Công thức tính điều hướng bên cạnh: `200+8n`.\n\n### Quy tắc tương tác\n\n- Điều hướng cấp một và cấp cuối cùng phải phân biệt được bằng trực quan;\n- Mục hiện tại phải có mức ưu tiên hiển thị cao nhất;\n- Khi mục điều hướng hiện tại bị thu gọn, style của mục hiện tại được áp dụng cho cấp cha của nó;\n- Thanh điều hướng bên trái hỗ trợ cả kiểu accordion và kiểu mở rộng; bạn có thể chọn kiểu phù hợp nhất với trường hợp của mình.\n\n## Quy tắc trực quan\n\nStyle của điều hướng phải phù hợp với cấp của nó.\n\n- **Nhấn mạnh bằng khối màu**\n\n  Khi màu nền là màu đậm, bạn có thể dùng kiểu này cho mục điều hướng cấp cha của trang hiện tại.\n\n- **Vạch nổi bật**\n\n  Khi màu nền là màu sáng, bạn có thể dùng kiểu này cho mục điều hướng của trang hiện tại; chúng tôi khuyên dùng cho mục cuối cùng của đường dẫn điều hướng.\n\n- **Chữ nổi bật**\n\n  Xét về mặt trực quan, chữ nổi bật mạnh hơn khối màu; kiểu này thường dùng cho cấp cha của mục hiện tại.\n\n- **Tăng cỡ chữ**\n\n  `12px`, `14px` là cỡ chữ tiêu chuẩn của điều hướng, `14px` được dùng cho cấp một và cấp hai của điều hướng. Bạn có thể chọn cỡ chữ phù hợp với cấp của điều hướng.\n\n## Tổng quan component\n\n- `Layout`: Khung bao bố cục, bên trong có thể lồng `Header` `Sider` `Content` `Footer` hoặc chính `Layout`, và có thể đặt trong bất kỳ container cha nào.\n- `Header`: Bố cục phía trên với style mặc định, bên trong có thể lồng bất kỳ phần tử nào, và phải đặt trong `Layout`.\n- `Sider`: Thanh bên với style mặc định và các chức năng cơ bản, bên trong có thể lồng bất kỳ phần tử nào, và phải đặt trong `Layout`.\n- `Content`: Bố cục nội dung với style mặc định, bên trong có thể lồng bất kỳ phần tử nào, và phải đặt trong `Layout`.\n- `Footer`: Bố cục phía dưới với style mặc định, bên trong có thể lồng bất kỳ phần tử nào, và phải đặt trong `Layout`.\n\n## Ví dụ" : "## Specification\n\n### Size\n\nThe first level navigation is left aligned near a logo, and the secondary menu is right aligned.\n\n- Top Navigation: the height of the first level navigation is `64px`, and the second level navigation is `48px`.\n- Top Navigation (for landing pages): the height of the first level navigation is `80px`, and the second level navigation is `56px`.\n- Calculation formula of a top navigation: `48+8n`.\n- Calculation formula of an aside navigation: `200+8n`.\n\n### Interaction rules\n\n- The first level navigation and the last level navigation should be distinguishable by visualization;\n- The current item should have the highest priority of visualization;\n- When the current navigation item is collapsed, the style of the current navigation item is applied to its parent level;\n- The left side navigation bar has support for both the accordion and expanding styles; you can choose the one that fits your case the best.\n\n## Visualization rules\n\nStyle of a navigation should conform to its level.\n\n- **Emphasis by colorblock**\n\n  When the background color is a deep color, you can use this pattern for the parent level navigation item of the current page.\n\n- **The highlight match stick**\n\n  When the background color is a light color, you can use this pattern for the current page navigation item; we recommend using it for the last item of the navigation path.\n\n- **Highlighted font**\n\n  From the visualization aspect, a highlighted font is stronger than colorblock; this pattern is often used for the parent level of the current item.\n\n- **Enlarge the size of the font**\n\n  `12px`, `14px` is a standard font size of navigation's, `14px` is used for the first and the second level of the navigation. You can choose an appropriate font size regarding the level of your navigation.\n\n## Component Overview\n\n- `Layout`: The layout wrapper, in which `Header` `Sider` `Content` `Footer` or `Layout` itself can be nested, and can be placed in any parent container.\n- `Header`: The top layout with the default style, in which any element can be nested, and must be placed in `Layout`.\n- `Sider`: The sidebar with default style and basic functions, in which any element can be nested, and must be placed in `Layout`.\n- `Content`: The content layout with the default style, in which any element can be nested, and must be placed in `Layout`.\n- `Footer`: The bottom layout with the default style, in which any element can be nested, and must be placed in `Layout`.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="layout-demo-basic" title="Basic Structure" of={BasicStructure} code={Demo0Source}>
        <DocMarkdown>{vi ? "Các bố cục trang cổ điển." : "Classic page layouts."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="layout-demo-top" title="Header-Content-Footer" of={HeaderContentFooter} code={Demo1Source}>
        <DocMarkdown>{vi ? "Bố cục \"header-content-footer\" cơ bản nhất.\n\nThông thường, thanh điều hướng chính được đặt ở đầu trang, gồm logo, điều hướng cấp một và menu phụ (người dùng, cài đặt, thông báo) theo thứ tự từ trái sang phải. Nội dung luôn được đặt trong một điều hướng có kích thước cố định (ví dụ: `1200px`), bố cục toàn trang ổn định và không bị ảnh hưởng bởi vùng hiển thị.\n\nCấu trúc trên-dưới phù hợp với thói quen xem từ trên xuống dưới, là mẫu điều hướng cổ điển của các trang web. Mẫu này giúp vùng làm việc chính hiệu quả, nhưng tốn một phần không gian dọc. Và vì không gian ngang của thanh điều hướng có hạn, mẫu này không phù hợp khi điều hướng cấp một có nhiều phần tử hoặc liên kết." : "The most basic \"header-content-footer\" layout.\n\nGenerally, the mainnav is placed at the top of the page, and includes the logo, the first level navigation, and the secondary menu (users, settings, notifications) from left to right in it. We always put contents in a fixed size navigation (eg: `1200px`), the layout of the whole page is stable, it's not affected by the viewing area.\n\nTop-bottom structure is conformed with the top-bottom viewing habit, it's a classical navigation pattern of websites. This pattern demonstrates efficiency in the main workarea, while using some vertical space. And because the horizontal space of the navigation is limited, this pattern is not suitable for cases when the first level navigation contains many elements or links."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="layout-demo-top-side" title="Header-Sider" of={HeaderSider} code={Demo2Source}>
        <DocMarkdown>{vi ? "Có cả điều hướng trên cùng và thanh bên, thường dùng cho trang tài liệu." : "Both the top navigation and the sidebar, commonly used in documentation site."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="layout-demo-top-side-2" title="Header Sider 2" of={HeaderSider2} code={Demo3Source}>
        <DocMarkdown>{vi ? "Có cả điều hướng trên cùng và thanh bên, thường dùng cho trang ứng dụng." : "Both the top navigation and the sidebar, commonly used in application site."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="layout-demo-side" title="Sider" of={Sider} code={Demo4Source}>
        <DocMarkdown>{vi ? "Bố cục hai cột. Menu sider có thể thu gọn khi không gian ngang bị hạn chế.\n\nThông thường, thanh điều hướng chính được đặt ở bên trái trang, và menu phụ được đặt ở phía trên vùng làm việc. Nội dung sẽ thích ứng bố cục theo vùng hiển thị để tận dụng tốt hơn không gian ngang, trong khi bố cục toàn trang không ổn định.\n\nCấp của điều hướng bên cạnh có thể mở rộng. Điều hướng cấp một, hai và ba có thể được trình bày mượt mà và liên quan hơn, và điều hướng bên cạnh có thể được cố định, giúp người dùng chuyển nhanh và nhận ra vị trí hiện tại, cải thiện trải nghiệm. Tuy nhiên, điều hướng này chiếm một phần không gian ngang của nội dung." : "Two-columns layout. The sider menu can be collapsed when horizontal space is limited.\n\nGenerally, the mainnav is placed on the left side of the page, and the secondary menu is placed on the top of the working area. Contents will adapt the layout to the viewing area to improve the horizontal space usage, while the layout of the whole page is not stable.\n\nThe level of the aside navigation is scalable. The first, second, and third level navigations could be present more fluently and relevantly, and aside navigation can be fixed, allowing the user to quickly switch and spot the current position, improving the user experience. However, this navigation occupies some horizontal space of the contents."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="layout-demo-custom-trigger" title="Custom trigger" of={CustomTrigger} code={Demo5Source}>
        <DocMarkdown>{vi ? "Nếu muốn dùng trigger tuỳ biến, bạn có thể ẩn trigger mặc định bằng cách đặt `trigger={null}`." : "If you want to use a customized trigger, you can hide the default one by setting `trigger={null}`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="layout-demo-collapsible-overlay" title="Collapsible overlay" of={CollapsibleOverlay} code={Demo6Source}>
        <DocMarkdown>{vi ? "Dùng trigger tuỳ biến gắn ở cạnh Sider để thu gọn hoặc mở rộng nó. Sider khi mở rộng có thể rời khỏi luồng tài liệu và phủ lên nội dung bằng style nghiệp vụ để tránh làm chật vùng nội dung." : "Use a custom trigger attached to the Sider edge to collapse or expand it. The expanded Sider can leave the document flow and overlay the content with business styles to avoid squeezing the content area."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="layout-demo-responsive" title="Responsive" of={Responsive} code={Demo7Source}>
        <DocMarkdown>{vi ? "Layout.Sider hỗ trợ bố cục responsive.\n\n> Lưu ý: Bạn có thể có bố cục responsive bằng cách đặt `breakpoint`, Sider sẽ thu gọn về chiều rộng `collapsedWidth` khi chiều rộng cửa sổ nhỏ hơn `breakpoint`. Và một trigger đặc biệt sẽ xuất hiện nếu `collapsedWidth` được đặt là 0." : "Layout.Sider supports responsive layout.\n\n> Note: You can get a responsive layout by setting `breakpoint`, the Sider will collapse to the width of `collapsedWidth` when window width is below the `breakpoint`. And a special trigger will appear if the `collapsedWidth` is set to 0."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="layout-demo-fixed" title="Fixed Header" of={FixedHeader} code={Demo8Source}>
        <DocMarkdown>{vi ? "Sticky Header thường dùng để cố định điều hướng trên cùng nhằm thuận tiện chuyển trang." : "Sticky Header is generally used to fix the top navigation to facilitate page switching."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="layout-demo-fixed-sider" title="Fixed Sider" of={FixedSider} code={Demo9Source}>
        <DocMarkdown>{vi ? "Khi xử lý nội dung dài, sider dạng sticky có thể mang lại trải nghiệm tốt hơn." : "When dealing with long content, a sticky sider can provide a better user experience."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{["## API\n\n", "```jsx\n<Layout>\n  <Header>header</Header>\n  <Layout>\n    <Sider>left sidebar</Sider>\n    <Content>main content</Content>\n    <Sider>right sidebar</Sider>\n  </Layout>\n  <Footer>footer</Footer>\n</Layout>\n```", vi ? "\n\n### Layout\n\nKhung bao.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| hasSider | Children có chứa Sider hay không, thông thường không cần gán. Hữu ích trong ssr để tránh nhấp nháy style | boolean | - | × |\n\n### Layout.Sider\n\nThanh bên.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| breakpoint | Breakpoints của bố cục responsive | `xs` \\| `sm` \\| `md` \\| `lg` \\| `xl` \\| `xxl` \\| `xxxl` | - |\n| classNames | Tuỳ biến class cho từng cấu trúc semantic bên trong component Sider, hỗ trợ object hoặc hàm | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - |\n| collapsed | Đặt trạng thái hiện tại | boolean | - |\n| collapsedWidth | Chiều rộng của thanh bên khi thu gọn, đặt là 0 thì một trigger đặc biệt sẽ xuất hiện | number | 80 |\n| collapsible | Có thể thu gọn hay không | boolean | false |\n| defaultCollapsed | Đặt trạng thái ban đầu | boolean | false |\n| reverseArrow | Đảo hướng mũi tên, dùng cho sider mở rộng từ bên phải | boolean | false |\n| styles | Tuỳ biến style inline cho từng cấu trúc semantic bên trong component Sider, hỗ trợ object hoặc hàm | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - |\n| theme | Chủ đề màu của thanh bên | `light` \\| `dark` | `dark` |\n| trigger | Chỉ định trigger tuỳ biến, đặt là null để ẩn trigger | ReactNode | - |\n| width | Chiều rộng của thanh bên | number \\| string | 200 |\n| zeroWidthTriggerStyle | Tuỳ biến style của trigger đặc biệt xuất hiện khi `collapsedWidth` là 0 | object | - |\n| onBreakpoint | Hàm callback, được chạy khi breakpoints thay đổi | (broken) => {} | - |\n| onCollapse | Hàm callback, được chạy khi bấm trigger hoặc khi bố cục responsive được kích hoạt | (collapsed, type) => {} | - |\n\n## Semantic DOM" : "\n\n### Layout\n\nThe wrapper.\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| hasSider | Whether contain Sider in children, don't have to assign it normally. Useful in ssr avoid style flickering | boolean | - | × |\n\n### Layout.Sider\n\nThe sidebar.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| breakpoint | Breakpoints of the responsive layout | `xs` \\| `sm` \\| `md` \\| `lg` \\| `xl` \\| `xxl` \\| `xxxl` | - |\n| classNames | Customize class for each semantic structure inside the Sider component, supports object or function | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - |\n| collapsed | To set the current status | boolean | - |\n| collapsedWidth | Width of the collapsed sidebar, by setting to 0 a special trigger will appear | number | 80 |\n| collapsible | Whether can be collapsed | boolean | false |\n| defaultCollapsed | To set the initial status | boolean | false |\n| reverseArrow | Reverse direction of arrow, for a sider that expands from the right | boolean | false |\n| styles | Customize inline style for each semantic structure inside the Sider component, supports object or function | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - |\n| theme | Color theme of the sidebar | `light` \\| `dark` | `dark` |\n| trigger | Specify the customized trigger, set to null to hide the trigger | ReactNode | - |\n| width | Width of the sidebar | number \\| string | 200 |\n| zeroWidthTriggerStyle | To customize the styles of the special trigger that appears when `collapsedWidth` is 0 | object | - |\n| onBreakpoint | The callback function, executed when breakpoints changed | (broken) => {} | - |\n| onCollapse | The callback function, executed by clicking the trigger or activating the responsive layout | (collapsed, type) => {} | - |\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo10 /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "#### Chiều rộng breakpoint\n\n" : "#### breakpoint width\n\n", "```js\n{\n  xs: '480px',\n  sm: '576px',\n  md: '768px',\n  lg: '992px',\n  xl: '1200px',\n  xxl: '1600px',\n  xxxl: '1920px',\n}\n```", "\n\n## Design Token"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Layout" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Layout/Layout",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Xử lý bố cục tổng thể của một trang." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Basic Structure */
export const BasicStructure: Story = {
  name: "Basic Structure",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Các bố cục trang cổ điển." },
      source: { code: Demo0Source, language: 'tsx' },
    },
    // a11y exception: several page layouts on one page by design
    a11y: { config: { rules: [{"id":"landmark-no-duplicate-main","enabled":false},{"id":"landmark-unique","enabled":false}] } },
  },
}

/** Header-Content-Footer */
export const HeaderContentFooter: Story = {
  name: "Header-Content-Footer",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Bố cục \"header-content-footer\" cơ bản nhất.\n\nThông thường, thanh điều hướng chính được đặt ở đầu trang, gồm logo, điều hướng cấp một và menu phụ (người dùng, cài đặt, thông báo) theo thứ tự từ trái sang phải. Nội dung luôn được đặt trong một điều hướng có kích thước cố định (ví dụ: `1200px`), bố cục toàn trang ổn định và không bị ảnh hưởng bởi vùng hiển thị.\n\nCấu trúc trên-dưới phù hợp với thói quen xem từ trên xuống dưới, là mẫu điều hướng cổ điển của các trang web. Mẫu này giúp vùng làm việc chính hiệu quả, nhưng tốn một phần không gian dọc. Và vì không gian ngang của thanh điều hướng có hạn, mẫu này không phù hợp khi điều hướng cấp một có nhiều phần tử hoặc liên kết." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Header-Sider */
export const HeaderSider: Story = {
  name: "Header-Sider",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Có cả điều hướng trên cùng và thanh bên, thường dùng cho trang tài liệu." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Header Sider 2 */
export const HeaderSider2: Story = {
  name: "Header Sider 2",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Có cả điều hướng trên cùng và thanh bên, thường dùng cho trang ứng dụng." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Sider */
export const Sider: Story = {
  name: "Sider",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Bố cục hai cột. Menu sider có thể thu gọn khi không gian ngang bị hạn chế.\n\nThông thường, thanh điều hướng chính được đặt ở bên trái trang, và menu phụ được đặt ở phía trên vùng làm việc. Nội dung sẽ thích ứng bố cục theo vùng hiển thị để tận dụng tốt hơn không gian ngang, trong khi bố cục toàn trang không ổn định.\n\nCấp của điều hướng bên cạnh có thể mở rộng. Điều hướng cấp một, hai và ba có thể được trình bày mượt mà và liên quan hơn, và điều hướng bên cạnh có thể được cố định, giúp người dùng chuyển nhanh và nhận ra vị trí hiện tại, cải thiện trải nghiệm. Tuy nhiên, điều hướng này chiếm một phần không gian ngang của nội dung." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Custom trigger */
export const CustomTrigger: Story = {
  name: "Custom trigger",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Nếu muốn dùng trigger tuỳ biến, bạn có thể ẩn trigger mặc định bằng cách đặt `trigger={null}`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Collapsible overlay */
export const CollapsibleOverlay: Story = {
  name: "Collapsible overlay",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Dùng trigger tuỳ biến gắn ở cạnh Sider để thu gọn hoặc mở rộng nó. Sider khi mở rộng có thể rời khỏi luồng tài liệu và phủ lên nội dung bằng style nghiệp vụ để tránh làm chật vùng nội dung." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Responsive */
export const Responsive: Story = {
  name: "Responsive",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Layout.Sider hỗ trợ bố cục responsive.\n\n> Lưu ý: Bạn có thể có bố cục responsive bằng cách đặt `breakpoint`, Sider sẽ thu gọn về chiều rộng `collapsedWidth` khi chiều rộng cửa sổ nhỏ hơn `breakpoint`. Và một trigger đặc biệt sẽ xuất hiện nếu `collapsedWidth` được đặt là 0." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Fixed Header */
export const FixedHeader: Story = {
  name: "Fixed Header",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Sticky Header thường dùng để cố định điều hướng trên cùng nhằm thuận tiện chuyển trang." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Fixed Sider */
export const FixedSider: Story = {
  name: "Fixed Sider",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Khi xử lý nội dung dài, sider dạng sticky có thể mang lại trải nghiệm tốt hơn." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}
