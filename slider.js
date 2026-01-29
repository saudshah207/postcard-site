function setUpSliderNavigationControls({
  sliderWrapper,
  scrollableSlider,
  sliderItems,
  navigationArrowButtons,
}) {
  const sliderItem = sliderItems[0];

  let sliderItemWidth = sliderItem.clientWidth,
    sliderGap = getScrollableSliderGap(),
    scrolledWidthPerSingleItemScroll = sliderItemWidth + sliderGap;

  const updateNecessaryDimensionsforScroll = debounce(() => {
    sliderItemWidth = sliderItem.clientWidth;
    scrolledWidthPerSingleItemScroll = sliderItemWidth + sliderGap;
  }, 150);

  window.addEventListener("resize", updateNecessaryDimensionsforScroll);

  /* debounce returns a function, calling debounce 
    will call this returned function. If a variable is 
    assigned this debounce, it will store the function 
    debounce returns and calling that variable will 
    call the returned function */
  function debounce(callback, wait) {
    let timeoutId = null;

    return function (...args) {
      clearTimeout(timeoutId);

      timeoutId = setTimeout(callback, wait, ...args);
    };
  }

  sliderWrapper.addEventListener("click", scrollSliderWithNavigationControls);

  function scrollSliderWithNavigationControls(event) {
    const clickedArrowButton = navigationArrowButtons.find((arrowButton) =>
      arrowButton.contains(event.target),
    );

    if (clickedArrowButton)
      clickedArrowButton.classList.contains("prev")
        ? scrollSlider(-1)
        : scrollSlider(1);
  }

  function scrollSlider(change) {
    const scrollWidth = change * scrolledWidthPerSingleItemScroll;

    const scrollOptions = {
      top: 0,
      left: scrollWidth,
      behavior: "smooth",
    };

    scrollableSlider.scrollBy(scrollOptions);
  }

  function getScrollableSliderGap() {
    const gapStyle = getComputedStyle(scrollableSlider).gap;
    return +gapStyle.substring(0, gapStyle.indexOf("px"));
  }
}

(function () {
  const sliderWrapper = document.querySelector(".slider-wrapper"),
    scrollableSlider = sliderWrapper.querySelector(".slider");

  setUpSliderNavigationControls({
    sliderWrapper,
    scrollableSlider,
    sliderItems: Array.from(scrollableSlider.querySelectorAll(".slider-item")),
    navigationArrowButtons: Array.from(
      sliderWrapper.querySelectorAll(".navigation-buttons > button"),
    ),
  });
})();
