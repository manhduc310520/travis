import React from 'react';
// the icon list, not the package entry (see IconSearch.tsx)
import * as AllIcons from '@ant-design/icons/es/icons';
import { App } from 'antd';
import { createStyles } from 'antd-style';
import copy from 'antd/es/_util/copy';
import { clsx } from 'clsx';

import useLocale, { useUiText } from '../../../hooks/useLocale';
import type { ThemeType } from './IconSearch';

const allIcons: { [key: PropertyKey]: any } = AllIcons;

const useStyle = createStyles(({ cssVar, token, css, prefixCls }) => {
  const { iconCls } = token;
  return {
    iconItem: css`
      display: inline-flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      margin-inline-start: 0 !important;
      margin-inline-end: 0 !important;
      padding-inline-start: 0 !important;
      padding-inline-end: 0 !important;
      position: relative;
      width: 100%;
      height: 100px;
      overflow: hidden;
      color: #555;
      text-align: center;
      list-style: none;
      background-color: inherit;
      border-radius: ${cssVar.borderRadiusSM};
      cursor: pointer;
      transition: all ${cssVar.motionDurationSlow} ease-in-out;
      ${token.iconCls} {
        margin: ${cssVar.marginXS} 0;
        font-size: 36px;
        transition: transform ${cssVar.motionDurationSlow} ease-in-out;
        will-change: transform;
      }
      &:hover {
        color: ${cssVar.colorWhite};
        background-color: ${cssVar.colorPrimary};
        ${iconCls} {
          transform: scale(1.3);
        }
        .${prefixCls}-badge {
          color: ${cssVar.colorWhite};
        }
      }
      &.TwoTone:hover {
        background-color: #8ecafe;
      }
      &.copied:hover {
        color: rgba(255, 255, 255, 0.2);
      }
      &::after {
        content: attr(data-copied);
        position: absolute;
        top: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        line-height: 100px;
        color: ${cssVar.colorTextLightSolid};
        text-align: center;
        background-color: ${cssVar.colorPrimary};
        opacity: 0;
        transition: all ${cssVar.motionDurationSlow} cubic-bezier(0.18, 0.89, 0.32, 1.28);
      }
      &.copied::after {
        opacity: 1;
      }
    `,
    newIconVersion: css`
      position: absolute;
      inset-block-start: 0;
      inset-inline-end: 0;
      z-index: 1;
      padding: 0 ${cssVar.paddingXXS};
      color: ${cssVar.colorWhite};
      font-size: ${cssVar.fontSizeSM};
      line-height: ${cssVar.lineHeightSM};
      background-color: ${cssVar.colorSuccess};
      border-start-end-radius: ${cssVar.borderRadiusSM};
      border-end-start-radius: ${cssVar.borderRadiusSM};
    `,
    anticonCls: css`
      display: block;
      font-family: 'Lucida Console', Consolas, Monaco, 'Andale Mono', 'Ubuntu Mono', monospace;
      white-space: nowrap;
      text-align: center;
      transform: scale(0.8);
      .${prefixCls}-badge {
        transition: color ${cssVar.motionDurationSlow} ease-in-out;
      }
    `,
  };
});

const locales = {
  en: {
    errMessage: 'Copy icon name failed, please try again.',
  },
};

export interface CopyableIconProps {
  name: string;
  isNew: boolean;
  newIconVersion: string;
  theme: ThemeType;
  justCopied: string | null;
  onCopied: (type: string, text: string) => void;
}

const CopyableIcon: React.FC<CopyableIconProps> = (props) => {
  const { message } = App.useApp();
  const { name, isNew, newIconVersion, justCopied, theme, onCopied } = props;
  const [locale] = useLocale(locales);
  const t = useUiText();
  const { styles } = useStyle();

  const onCopy = async (text: string) => {
    const result = await copy(text);
    if (result) {
      onCopied(name, text);
    } else {
      message.error(locale.errMessage);
    }
  };
  // Derive the theme from the icon name so the correct hover style applies even
  // in the "All" view, where a single list mixes icons of different themes.
  const themeClass = name.match(/(Outlined|Filled|TwoTone)$/)?.[0] ?? theme;
  return (
    <li
      className={clsx(themeClass, styles.iconItem, { copied: justCopied === name })}
      data-copied={t('Copied!')}
      onClick={() => onCopy(`<${name} />`)}
      style={{ cursor: 'pointer' }}
    >
      {/* FABi: no "new in version" badge, the docs describe one version only */}
      {React.createElement(allIcons[name])}
      <span className={styles.anticonCls}>{name}</span>
    </li>
  );
};

export default CopyableIcon;
