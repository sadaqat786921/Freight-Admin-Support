import { useAppSelector } from "@/hooks/store"
import { ROLE_PRESETS } from "@/mock/Settings"

/** True when the signed-in role can open this section (Admin can open everything). */
export default function useCan() {
  const viewAs = useAppSelector((st) => st.ui.viewAs)
  const allowed = ROLE_PRESETS[viewAs] || []
  return (id: string) => viewAs === "Admin" || allowed.includes(id)
}
