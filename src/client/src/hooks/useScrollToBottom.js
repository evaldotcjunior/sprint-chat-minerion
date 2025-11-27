import { useEffect, useRef } from 'react';

/**
 * Custom hook to auto-scroll to bottom when messages change
 * @param {Array} dependencies - Dependencies to trigger scroll (usually messages array)
 * @returns {Object} Ref to attach to scrollable container
 */
export const useScrollToBottom = (dependencies = []) => {
  const scrollRef = useRef(null);
  const isUserScrolling = useRef(false);

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) return;

    // Check if user is near bottom (within 100px)
    const isNearBottom = () => {
      const { scrollTop, scrollHeight, clientHeight } = scrollElement;
      return scrollHeight - scrollTop - clientHeight < 100;
    };

    // Track user scrolling
    const handleScroll = () => {
      isUserScrolling.current = !isNearBottom();
    };

    scrollElement.addEventListener('scroll', handleScroll);

    // Auto-scroll to bottom if user is near bottom or this is first message
    if (!isUserScrolling.current || dependencies[0]?.length <= 1) {
      scrollElement.scrollTo({
        top: scrollElement.scrollHeight,
        behavior: 'smooth'
      });
    }

    return () => {
      scrollElement.removeEventListener('scroll', handleScroll);
    };
  }, dependencies);

  return scrollRef;
};
