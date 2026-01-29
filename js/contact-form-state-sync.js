function setUpContactFormStateSyncScript(contactForm) {
  const contactPurposeSelectElement = contactForm.querySelector(
      'select[name="purpose"]',
    ),
    textAreaElement = contactForm.querySelector("textarea");

  const planPurchasePlaceHolderText = "Any Comments";

  const selectedPlanKey = "selected-plan",
    planOptionValueAttributeSuffix = "-plan-buy";

  let selectedPlan = localStorage.getItem(selectedPlanKey);

  setUpSettingStoredSelectedPlanOnContactForm(
    contactPurposeSelectElement,
    textAreaElement,
  );

  function setUpSettingStoredSelectedPlanOnContactForm(
    contactPurposeSelectElement,
    textArea,
  ) {
    if (selectedPlan === null) return;

    setStoredSelectedPlan();

    function setStoredSelectedPlan() {
      const defaultSelectedOption =
          contactPurposeSelectElement.querySelector("option[selected]"),
        optionToSelectValueAttribute =
          selectedPlan + planOptionValueAttributeSuffix,
        optionToSelect = contactPurposeSelectElement.querySelector(
          `option[value="${optionToSelectValueAttribute}"]`,
        );

      defaultSelectedOption.removeAttribute("selected");

      contactPurposeSelectElement.value = optionToSelectValueAttribute;

      optionToSelect.setAttribute("selected", "");
    }

    changeTextAreaPlaceHolderText(textArea, planPurchasePlaceHolderText);
  }

  function changeTextAreaPlaceHolderText(
    textArea = textAreaElement,
    newPlaceHolder,
  ) {
    if (textArea === null) return;

    textArea.placeholder = newPlaceHolder;
  }

  contactPurposeSelectElement.addEventListener(
    "change",
    updatePlaceHolderTextIfNeeded,
  );

  contactPurposeSelectElement.addEventListener(
    "change",
    updateStoredSelectedPlan,
  );

  function updateStoredSelectedPlan(event) {
    const newSelectedOptionValue = event.target.value;

    const planOptionValueAttributeSuffixIndex = newSelectedOptionValue.indexOf(
      planOptionValueAttributeSuffix,
    );

    const isPlanPurchaseOption =
      planOptionValueAttributeSuffixIndex === -1 ? false : true;

    if (!isPlanPurchaseOption && localStorage.getItem(selectedPlanKey)) {
      localStorage.removeItem(selectedPlanKey);
      selectedPlan = null;
    } else {
      const newSelectedPlan = newSelectedOptionValue.slice(
        0,
        planOptionValueAttributeSuffixIndex,
      );

      if (newSelectedPlan !== selectedPlan) {
        localStorage.setItem(selectedPlanKey, newSelectedPlan);
        selectedPlan = newSelectedPlan;
      }
    }
  }

  function updatePlaceHolderTextIfNeeded(event) {
    const newSelectedOptionValue = event.target.value;

    const currentPlaceHolderText = textAreaElement.placeholder,
      defaultPlaceHolderText = "Your Message";

    let isPlanPurchaseOptionSelected = false;

    console.log(newSelectedOptionValue);
    if (newSelectedOptionValue.includes(planOptionValueAttributeSuffix)) {
      isPlanPurchaseOptionSelected = true;

      if (currentPlaceHolderText !== planPurchasePlaceHolderText)
        changeTextAreaPlaceHolderText(
          textAreaElement,
          planPurchasePlaceHolderText,
        );
    }

    if (
      !isPlanPurchaseOptionSelected &&
      currentPlaceHolderText !== defaultPlaceHolderText
    )
      changeTextAreaPlaceHolderText(textAreaElement, defaultPlaceHolderText);
  }
}

setUpContactFormStateSyncScript(document.querySelector(".contact-form"));
