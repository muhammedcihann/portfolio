import { useState, useEffect, useRef } from 'react';

/**
 * Bir eleman ekrana girdiğinde animasyonu tetiklemek için kullanılan custom hook.
 * @param {object} options - IntersectionObserver için seçenekler.
 * @returns {[React.RefObject<HTMLElement>, boolean]} - Gözlemlenecek elemana atanacak ref ve görünürlük durumu.
 */
export const useAnimateOnScroll = (options = { threshold: 0.1 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      // Eleman ekrana girdiğinde state'i güncelle ve gözlemlemeyi bırak.
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, options);

    const currentElement = ref.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => currentElement && observer.unobserve(currentElement);
  }, [options]);

  return [ref, isVisible];
};