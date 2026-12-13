import { AccessibilityInfo, type HostInstance } from "react-native";

export function moveScreenReaderFocus(target: HostInstance | null): void {
  if (target) {
    AccessibilityInfo.sendAccessibilityEvent(target, "focus");
  }
}
