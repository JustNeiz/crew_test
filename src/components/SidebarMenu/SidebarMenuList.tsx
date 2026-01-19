import { type FC } from "react";
import type { SidebarMenuItem } from "./SidebarMenu.types";
import css from "./SidebarMenu.module.css";

interface SidebarMenuListProps {
  items: SidebarMenuItem[];
  expandedIds: string[];
  onToggleExpand: (id: string) => void;
  depth?: number;
}

const SidebarMenuList: FC<SidebarMenuListProps> = ({
  items,
  expandedIds,
  onToggleExpand,
  depth = 0,
}) => (
  <ul className={css.menuList} data-depth={depth}>
    {items.map((item) => {
      const hasChildren = item.children && item.children.length > 0;
      const isExpanded = expandedIds.includes(item.id);

      return (
        <li key={item.id} className={css.menuItem}>
          <button
            type="button"
            className={css.menuButton}
            onClick={() => {
              if (hasChildren) {
                onToggleExpand(item.id);
              }
              item.onClick?.();
            }}
          >
            <span className={css.menuLabel}>{item.label}</span>
            {hasChildren && (
              <span className={css.caret} data-open={isExpanded}>
                ▸
              </span>
            )}
          </button>
          {hasChildren && (
            <div className={css.submenu} data-open={isExpanded} aria-hidden={!isExpanded}>
              <SidebarMenuList
                items={item.children!}
                expandedIds={expandedIds}
                onToggleExpand={onToggleExpand}
                depth={depth + 1}
              />
            </div>
          )}
        </li>
      );
    })}
  </ul>
);

export default SidebarMenuList;
