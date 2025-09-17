import {
  User,
  Avatar,
  Pointer,
  Menu,
  EditPen,
  Tools,
  HomeFilled,
  Food,
  Opportunity,
  Fold,
  Expand,
} from '@element-plus/icons-vue'

export const icons = {
  User,
  Avatar,
  Pointer,
  Menu,
  EditPen,
  Tools,
  HomeFilled,
  Food,
  Opportunity,
  Fold,
  Expand,
} as const

export type IconKey = keyof typeof icons

export const getIcon = (iconName: string) => {
  const key = iconName as IconKey
  return icons[key] || User
}
