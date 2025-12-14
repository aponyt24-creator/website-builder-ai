import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useAnimation(callback: () => void, dependencies: unknown[] = []) {
  useEffect(callback, dependencies);
}

interface ScrollTriggerOptions {
  onEnter?: () => void;
  onLeave?: () => void;
  onToggle?: (isActive: boolean) => void;
  [key: string]: unknown;
}

export function useScrollTrigger(
  elementRef: React.RefObject<HTMLElement>,
  options: ScrollTriggerOptions = {}
) {
  useEffect(() => {
    if (!elementRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: elementRef.current,
      ...options,
    } as ScrollTrigger.Vars);

    return () => {
      trigger.kill();
    };
  }, [elementRef, options]);
}
