// Docs page and examples: rate. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import { Rate } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/size"
import Demo1Source from "./demo/size.tsx?raw"
import Demo2 from "./demo/half"
import Demo2Source from "./demo/half.tsx?raw"
import Demo3 from "./demo/text"
import Demo3Source from "./demo/text.tsx?raw"
import Demo4 from "./demo/disabled"
import Demo4Source from "./demo/disabled.tsx?raw"
import Demo5 from "./demo/clear"
import Demo5Source from "./demo/clear.tsx?raw"
import Demo6 from "./demo/character"
import Demo6Source from "./demo/character.tsx?raw"
import Demo7 from "./demo/character-function"
import Demo7Source from "./demo/character-function.tsx?raw"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"allowClear":{"description":"Có cho phép xoá khi nhấp lại hay không"},"allowHalf":{"description":"Có cho phép chọn nửa sao hay không"},"character":{"description":"Ký tự tuỳ chỉnh của rate"},"count":{"description":"Số lượng sao"},"defaultValue":{"description":"Giá trị mặc định"},"disabled":{"description":"Nếu chỉ đọc thì không thể tương tác"},"keyboard":{"description":"Hỗ trợ thao tác bằng bàn phím"},"size":{"description":"Kích thước sao"},"tooltips":{"description":"Tuỳ chỉnh tooltip cho từng ký tự"},"value":{"description":"Giá trị hiện tại"},"onBlur":{"description":"Hàm callback khi component mất focus"},"onChange":{"description":"Hàm callback khi chọn giá trị"},"onFocus":{"description":"Hàm callback khi component nhận focus"},"onHoverChange":{"description":"Hàm callback khi rê chuột vào một mục"},"onKeyDown":{"description":"Hàm callback khi nhấn phím trên component"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Dùng để đánh giá một đối tượng nào đó." : "Used for rating operation on something."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Hiển thị đánh giá.\n- Thao tác đánh giá nhanh một đối tượng.\n\n## Ví dụ" : "## When To Use\n\n- Show evaluation.\n- A quick rating operation on something.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="rate-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng đơn giản nhất." : "The simplest usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="rate-demo-size" title="Sizes" of={Sizes} code={Demo1Source}>
        <DocMarkdown>{vi ? "Ba kích thước." : "Three sizes."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="rate-demo-half" title="Half star" of={HalfStar} code={Demo2Source}>
        <DocMarkdown>{vi ? "Hỗ trợ chọn nửa sao." : "Support select half star."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="rate-demo-text" title="Show copywriting" of={ShowCopywriting} code={Demo3Source}>
        <DocMarkdown>{vi ? "Thêm chữ mô tả vào component rate." : "Add copywriting in rate components."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="rate-demo-disabled" title="Read only" of={ReadOnly} code={Demo4Source}>
        <DocMarkdown>{vi ? "Chỉ đọc, không thể tương tác bằng chuột." : "Read only, can't use mouse to interact."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="rate-demo-clear" title="Clear star" of={ClearStar} code={Demo5Source}>
        <DocMarkdown>{vi ? "Cho phép xoá đánh giá khi nhấp lại vào cùng một ngôi sao." : "Allow clearing the rating when clicking the same star again."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="rate-demo-character" title="Other Character" of={OtherCharacter} code={Demo6Source}>
        <DocMarkdown>{vi ? "Thay ngôi sao mặc định bằng ký tự khác như chữ cái, chữ số, iconfont hoặc thậm chí chữ Hán." : "Replace the default star to other character like alphabet, digit, iconfont or even Chinese word."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="rate-demo-character-function" title="Customize character" of={CustomizeCharacter} code={Demo7Source}>
        <DocMarkdown>{vi ? "Có thể tuỳ chỉnh từng ký tự bằng `(RateProps) => ReactNode`." : "Can customize each character using `(RateProps) => ReactNode`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| allowClear | Có cho phép xoá khi nhấp lại hay không | boolean | true | × |\n| allowHalf | Có cho phép chọn nửa sao hay không | boolean | false | × |\n| character | Ký tự tuỳ chỉnh của rate | ReactNode \\| (RateProps) => ReactNode | &lt;StarFilled /> | × |\n| count | Số lượng sao | number | 5 | × |\n| defaultValue | Giá trị mặc định | number | 0 | × |\n| disabled | Nếu chỉ đọc thì không thể tương tác | boolean | false | × |\n| keyboard | Hỗ trợ thao tác bằng bàn phím | boolean | true | × |\n| size | Kích thước sao | 'small' \\| 'medium' \\| 'large' | 'medium' | × |\n| tooltips | Tuỳ chỉnh tooltip cho từng ký tự | TooltipProps[] \\| string\\[] | - | × |\n| value | Giá trị hiện tại | number | - | × |\n| onBlur | Hàm callback khi component mất focus | function() | - | × |\n| onChange | Hàm callback khi chọn giá trị | function(value: number) | - | × |\n| onFocus | Hàm callback khi component nhận focus | function() | - | × |\n| onHoverChange | Hàm callback khi rê chuột vào một mục | function(value: number) | - | × |\n| onKeyDown | Hàm callback khi nhấn phím trên component | function(event) | - | × |\n\n## Phương thức\n\n| Tên | Mô tả |\n| ------- | ------------ |\n| blur() | Bỏ focus |\n| focus() | Đặt focus |\n\n## Design Token" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| allowClear | Whether to allow clear when click again | boolean | true | × |\n| allowHalf | Whether to allow semi selection | boolean | false | × |\n| character | The custom character of rate | ReactNode \\| (RateProps) => ReactNode | &lt;StarFilled /> | × |\n| count | Star count | number | 5 | × |\n| defaultValue | The default value | number | 0 | × |\n| disabled | If read only, unable to interact | boolean | false | × |\n| keyboard | Support keyboard operation | boolean | true | × |\n| size | Star size | 'small' \\| 'medium' \\| 'large' | 'medium' | × |\n| tooltips | Customize tooltip by each character | TooltipProps[] \\| string\\[] | - | × |\n| value | The current value | number | - | × |\n| onBlur | Callback when component lose focus | function() | - | × |\n| onChange | Callback when select value | function(value: number) | - | × |\n| onFocus | Callback when component get focus | function() | - | × |\n| onHoverChange | Callback when hover item | function(value: number) | - | × |\n| onKeyDown | Callback when keydown on component | function(event) | - | × |\n\n## Methods\n\n| Name | Description |\n| ------- | ------------ |\n| blur() | Remove focus |\n| focus() | Get focus |\n\n## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Rate" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/Rate",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Dùng để đánh giá một đối tượng nào đó." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"defaultValue":3, onChange: fn()},
  argTypes: {"allowClear":{"description":"Whether to allow clear when click again","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"allowHalf":{"description":"Whether to allow semi selection","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"character":{"description":"The custom character of rate","table":{"type":{"summary":"ReactNode | (RateProps) => ReactNode"},"defaultValue":{"summary":"<StarFilled />"}},"control":false},"count":{"description":"Star count","table":{"type":{"summary":"number"},"defaultValue":{"summary":"5"}},"control":{"type":"number"}},"defaultValue":{"description":"The default value","table":{"type":{"summary":"number"},"defaultValue":{"summary":"0"}},"control":{"type":"number"}},"disabled":{"description":"If read only, unable to interact","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"keyboard":{"description":"Support keyboard operation","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"size":{"description":"Star size","table":{"type":{"summary":"'small' | 'medium' | 'large'"},"defaultValue":{"summary":"'medium'"}},"control":false},"tooltips":{"description":"Customize tooltip by each character","table":{"type":{"summary":"TooltipProps[] | string[]"}},"control":{"type":"object"}},"value":{"description":"The current value","table":{"type":{"summary":"number"}},"control":{"type":"number"}},"onBlur":{"description":"Callback when component lose focus","table":{"type":{"summary":"function()"}},"action":"onBlur"},"onChange":{"description":"Callback when select value","table":{"type":{"summary":"function(value: number)"}},"action":"onChange"},"onFocus":{"description":"Callback when component get focus","table":{"type":{"summary":"function()"}},"action":"onFocus"},"onHoverChange":{"description":"Callback when hover item","table":{"type":{"summary":"function(value: number)"}},"action":"onHoverChange"},"onKeyDown":{"description":"Callback when keydown on component","table":{"type":{"summary":"function(event)"}},"action":"onKeyDown"}},
  render: (args) => <Rate {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Rate, 'Rate']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
  play: async ({ args, canvas, canvasElement, userEvent, step }) => {
    await step('Pick five stars', async () => {
      const stars = canvas.getAllByRole('radio')
      await userEvent.click(stars[4])
      await expect(args.onChange).toHaveBeenCalledWith(5)
    })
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

/** Sizes */
export const Sizes: Story = {
  name: "Sizes",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Ba kích thước." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Half star */
export const HalfStar: Story = {
  name: "Half star",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Hỗ trợ chọn nửa sao." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Show copywriting */
export const ShowCopywriting: Story = {
  name: "Show copywriting",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Thêm chữ mô tả vào component rate." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Read only */
export const ReadOnly: Story = {
  name: "Read only",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Chỉ đọc, không thể tương tác bằng chuột." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Clear star */
export const ClearStar: Story = {
  name: "Clear star",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Cho phép xoá đánh giá khi nhấp lại vào cùng một ngôi sao." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Other Character */
export const OtherCharacter: Story = {
  name: "Other Character",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Thay ngôi sao mặc định bằng ký tự khác như chữ cái, chữ số, iconfont hoặc thậm chí chữ Hán." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Customize character */
export const CustomizeCharacter: Story = {
  name: "Customize character",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Có thể tuỳ chỉnh từng ký tự bằng `(RateProps) => ReactNode`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}
