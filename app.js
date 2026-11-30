(() => {
  const form = document.querySelector("#chat-form");
  const input = document.querySelector("#message-input");
  const sendButton = document.querySelector("#send-button");
  const messageList = document.querySelector("#message-list");
  const welcomeBlock = document.querySelector("#welcome-block");
  const suggestionSection = document.querySelector("#suggestion-section");
  const currentModeLabel = document.querySelector("#current-mode-label");
  const suggestionContext = document.querySelector("#suggestion-context");
  const composerModeHint = document.querySelector("#composer-mode-hint");
  const modeButtons = [...document.querySelectorAll("[data-mode]")];
  const clearButtons = [document.querySelector("#clear-chat"), document.querySelector("#new-chat")];
  const modeContent = {
    study: {
      label: "Study coach",
      context: "STUDY",
      hint: "Study mode",
      title: "Make progress<br /><em>feel possible.</em>",
      copy: "Tell me what you’re learning. I’ll help you understand it, make a realistic plan, and take the next step."
    },
    career: {
      label: "Career coach",
      context: "CAREER",
      hint: "Career mode",
      title: "Show your work<br /><em>with confidence.</em>",
      copy: "Bring a job goal, application question, or interview worry. I’ll help you prepare clearly and keep your story truthful."
    },
    everyday: {
      label: "Everyday helper",
      context: "EVERYDAY",
      hint: "Everyday mode",
      title: "Make space for<br /><em>what matters.</em>",
      copy: "Share what’s on your mind. I’ll help you sort the details and build a simple plan for your day."
    }
  };

  let activeMode = "study";
  let history = [];
  let isSending = false;

  function renderWelcome() {
    const content = modeContent[activeMode];
    document.querySelector("#welcome-title").innerHTML = content.title;
    document.querySelector("#welcome-copy").textContent = content.copy;
    currentModeLabel.textContent = content.label;
    suggestionContext.textContent = content.context;
    composerModeHint.textContent = content.hint;
  }

  function setMode(mode) {
    if (!modeContent[mode] || isSending) return;
    activeMode = mode;
    modeButtons.forEach((button) => {
      const selected = button.dataset.mode === mode;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    renderWelcome();
  }

  function addMessage(role, text, options = {}) {
    const article = document.createElement("article");
    article.className = `message ${role}${options.error ? " error" : ""}`;

    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = role === "user" ? "Y" : "M";

    const body = document.createElement("div");
    body.className = "message-body";
    body.textContent = text;

    article.append(avatar, body);
    messageList.append(article);
    document.body.classList.add("is-chatting");
    welcomeBlock.setAttribute("aria-hidden", "true");
    suggestionSection.setAttribute("aria-hidden", "true");
    messageList.scrollTop = messageList.scrollHeight;
    return article;
  }

  function addTypingIndicator() {
    const article = document.createElement("article");
    article.className = "message assistant";
    article.setAttribute("aria-label", "Mira is thinking");
    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "M";
    const dots = document.createElement("span");
    dots.className = "message-body typing-dots";
    dots.innerHTML = "<i></i><i></i><i></i>";
    article.append(avatar, dots);
    messageList.append(article);
    messageList.scrollTop = messageList.scrollHeight;
    return article;
  }

  function setBusy(value) {
    isSending = value;
    sendButton.disabled = value;
    sendButton.querySelector("span").textContent = value ? "Thinking" : "Send";
    modeButtons.forEach((button) => { button.disabled = value; });
  }

  async function sendMessage(text) {
    if (isSending || !text.trim()) return;
    const cleaned = text.trim().slice(0, 2500);
    addMessage("user", cleaned);
    history.push({ role: "user", content: cleaned });
    input.value = "";
    input.style.height = "auto";
    setBusy(true);
    const loading = addTypingIndicator();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: activeMode, messages: history.slice(-12) })
      });
      const result = await response.json().catch(() => ({}));
      loading.remove();
      if (!response.ok) {
        throw new Error(result.error || "Mira couldn’t reach the AI service. Please try again in a moment.");
      }
      const reply = typeof result.reply === "string" && result.reply.trim()
        ? result.reply.trim()
        : "I didn’t get a usable reply. Please try asking in another way.";
      history.push({ role: "assistant", content: reply });
      addMessage("assistant", reply);
    } catch (error) {
      loading.remove();
      addMessage("assistant", error.message || "Something went wrong. Please try again.", { error: true });
    } finally {
      setBusy(false);
      input.focus();
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
  });

  input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = `${Math.min(input.scrollHeight, 132)}px`;
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  document.querySelectorAll(".suggestion-card").forEach((card) => {
    card.addEventListener("click", () => sendMessage(card.dataset.prompt || ""));
  });

  modeButtons.forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.mode));
  });

  function clearConversation() {
    if (isSending) return;
    history = [];
    messageList.replaceChildren();
    document.body.classList.remove("is-chatting");
    welcomeBlock.removeAttribute("aria-hidden");
    suggestionSection.removeAttribute("aria-hidden");
    input.value = "";
    setMode(activeMode);
    input.focus();
  }

  clearButtons.forEach((button) => button.addEventListener("click", clearConversation));
  renderWelcome();
})();

