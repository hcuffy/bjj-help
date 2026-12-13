import { AccessibilityInfo } from "react-native";
import type { Mock } from "vitest";

const accessibilityMocks = AccessibilityInfo as unknown as {
  readonly announceForAccessibility: Mock<(announcement: string) => void>;
  readonly sendAccessibilityEvent: Mock<(handle: unknown, eventType: string) => void>;
};

export const announceForAccessibility = accessibilityMocks.announceForAccessibility;
export const sendAccessibilityEvent = accessibilityMocks.sendAccessibilityEvent;
