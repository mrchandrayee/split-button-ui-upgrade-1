(() => {
  const labels = {
    schedule: "Schedule for letter",
    delete: "Delete",
    draft: "Save Draft"
  };

  function closeMenu(wrapper, returnFocus = false) {
    const toggle = wrapper.querySelector("[data-menu-toggle]");
    const menu = wrapper.querySelector(".action-menu");
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    if (returnFocus) toggle.focus();
  }

  document.querySelectorAll("[data-split]").forEach(wrapper => {
    const toggle = wrapper.querySelector("[data-menu-toggle]");
    const menu = wrapper.querySelector(".action-menu");
    const main = wrapper.querySelector("[data-main-action]");
    const label = wrapper.querySelector("[data-main-label]");
    const feedback = document.querySelector(`[data-feedback="${wrapper.dataset.split}"]`);

    toggle.addEventListener("click", event => {
      event.stopPropagation();
      const open = toggle.getAttribute("aria-expanded") === "true";
      document.querySelectorAll("[data-split] .action-menu").forEach(other => {
        other.hidden = true;
        other.closest("[data-split]").querySelector("[data-menu-toggle]").setAttribute("aria-expanded", "false");
      });
      if (!open) {
        menu.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
      }
    });

    main.addEventListener("click", () => {
      closeMenu(wrapper);
      feedback.textContent = "Send action triggered.";
    });

    menu.querySelectorAll("[data-action]").forEach(item => {
      item.addEventListener("click", () => {
        const action = item.dataset.action;
        feedback.textContent = `${labels[action]} selected.`;
        label.textContent = action === "draft" ? "Draft Saved" : action === "schedule" ? "Scheduled" : "Deleted";
        closeMenu(wrapper);
      });
    });

    menu.addEventListener("keydown", event => {
      const items = [...menu.querySelectorAll('[role="menuitem"]')];
      const index = items.indexOf(document.activeElement);
      if (event.key === "ArrowDown") {
        event.preventDefault(); items[(index + 1) % items.length].focus();
      } else if (event.key === "ArrowUp") {
        event.preventDefault(); items[(index - 1 + items.length) % items.length].focus();
      } else if (event.key === "Escape") {
        event.preventDefault(); closeMenu(wrapper, true);
      }
    });
  });

  document.addEventListener("click", event => {
    document.querySelectorAll("[data-split]").forEach(wrapper => {
      if (!wrapper.contains(event.target)) closeMenu(wrapper);
    });
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      document.querySelectorAll("[data-split]").forEach(wrapper => closeMenu(wrapper));
    }
  });
})();
