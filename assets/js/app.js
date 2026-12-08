(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const toast = (message) => {
    const node = $("#toast");
    node.textContent = message;
    node.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => node.classList.remove("show"), 2600);
  };

  function navigate(view) {
    const target = $("#view-" + view);
    if (!target) return;
    $$(".view").forEach((item) => item.classList.toggle("active", item === target));
    $$("[data-view]").forEach((item) => item.classList.toggle("active", item.dataset.view === view));
    if (view === "messages" && window.innerWidth <= 560) {
      $("#view-messages").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (view !== "explore") $("#tutoring")?.classList.remove("focus-section");
  }
  $$("[data-view]").forEach((button) => button.addEventListener("click", () => {
    navigate(button.dataset.view);
    if (button.dataset.focus === "tutoring") {
      $("#tutoring")?.classList.add("focus-section");
      $("#tutoring")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }));

  const searchDrawer = $("#search-drawer");
  $("#search-toggle").addEventListener("click", () => {
    const open = searchDrawer.hidden;
    searchDrawer.hidden = !open;
    $("#search-toggle").setAttribute("aria-expanded", String(open));
    if (open) $("#global-search").focus();
  });
  $("#search-close").addEventListener("click", () => {
    searchDrawer.hidden = true;
    $("#search-toggle").setAttribute("aria-expanded", "false");
  });

  const dialog = $("#composer-dialog");
  $$("[data-open-composer]").forEach((button) => button.addEventListener("click", () => dialog.showModal()));
  $("#post-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const content = $("#post-content").value.trim();
    if (!content) return;
    const article = document.createElement("article");
    article.className = "post-card";
    const head = document.createElement("div");
    head.className = "post-head";
    head.innerHTML = '<span class="avatar avatar-blue">JA</span><div class="post-author"><strong>John Anchiza</strong><span>À l’instant</span></div>';
    const copy = document.createElement("p");
    copy.className = "post-copy";
    copy.textContent = content;
    const actions = document.createElement("div");
    actions.className = "post-actions";
    actions.innerHTML = '<button data-like>♡ <span>0</span></button><button data-comment>▢ <span>Commenter</span></button><button data-share>↗ <span>Partager</span></button>';
    article.append(head, copy, actions);
    $("#feed-list").prepend(article);
    $("#post-content").value = "";
    dialog.close();
    toast("Publication ajoutée au fil de démonstration.");
  });

  document.addEventListener("click", async (event) => {
    const like = event.target.closest("[data-like]");
    if (like) {
      const count = like.querySelector("span");
      const active = like.classList.toggle("liked");
      count.textContent = String(Math.max(0, Number(count.textContent) + (active ? 1 : -1)));
    }
    const comment = event.target.closest("[data-comment]");
    if (comment) {
      const area = comment.closest(".post-card").querySelector(".comment-area");
      if (!area) { toast("Les commentaires seront disponibles dans une prochaine version."); return; }
      area.hidden = !area.hidden;
      if (!area.hidden) area.querySelector("input").focus();
    }
    const share = event.target.closest("[data-share]");
    if (share) {
      const text = share.closest(".post-card").querySelector(".post-copy")?.textContent || "Publication Comekonekt";
      if (navigator.share) {
        try { await navigator.share({ title: "Comekonekt", text }); } catch (_) {}
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        toast("Texte copié pour le partager.");
      } else toast("Le partage sera disponible sur cet appareil.");
    }
    const favorite = event.target.closest(".market-favorite");
    if (favorite) {
      const active = favorite.getAttribute("aria-pressed") !== "true";
      favorite.setAttribute("aria-pressed", String(active));
      favorite.setAttribute("aria-label", active ? "Retirer des favoris" : "Ajouter aux favoris");
      toast(active ? "Annonce ajoutée aux favoris de démonstration." : "Annonce retirée des favoris.");
    }
    const alertButton = event.target.closest("[data-demo-alert]");
    if (alertButton) toast(alertButton.dataset.demoAlert);
    if (event.target.closest(".connect-button,.contact-seller,.tutor-contact")) toast("La messagerie réelle sera activée avec le backend.");
  });

  $$(".comment-area button").forEach((button) => button.addEventListener("click", () => {
    const input = button.previousElementSibling;
    if (input.value.trim()) { toast("Commentaire ajouté à cette démonstration."); input.value = ""; }
  }));

  const chatContent = {
    "Marie Kanku": { initials:"MK", cls:"avatar-purple", messages:[
      ["received","Salut John ! Tu avances sur le groupe de révision ?","10:35"],
      ["sent","Oui, je prépare une petite organisation pour cette semaine.","10:39"],
      ["received","Tu peux m’envoyer les exercices.","10:42"]
    ]},
    "Patrick Kasongo": { initials:"PK", cls:"avatar-orange", messages:[
      ["received","Salut ! Tu as vu les notes que j’ai partagées ?","Hier"],
      ["sent","Oui, merci pour le partage !","Hier"],
      ["received","Avec plaisir, on s’entraide.","Hier"]
    ]},
    "Amina Nsimba": { initials:"AN", cls:"avatar-green", messages:[
      ["received","On se retrouve à la bibliothèque ?","Lun."],
      ["sent","Oui, vers 14 heures. À tout à l’heure !","Lun."]
    ]}
  };
  function renderChat(name) {
    const chat=chatContent[name];
    if(!chat) return;
    $("#chat-name").textContent=name;
    $("#chat-avatar").textContent=chat.initials;
    $("#chat-avatar").className="avatar "+chat.cls;
    const area=$("#chat-messages");
    area.replaceChildren();
    chat.messages.forEach(([kind,content,time],index)=>{
      if(name==="Marie Kanku" && index===2){
        const divider=document.createElement("div");
        divider.className="unread-divider";
        divider.innerHTML="<span>1 message non lu</span>";
        area.append(divider);
      }
      const message=document.createElement("div");
      message.className="message "+kind;
      const body=document.createElement("span");
      body.textContent=content;
      const stamp=document.createElement("small");
      stamp.textContent=time;
      if(kind==="sent"){const checks=document.createElement("b");checks.className="message-check";checks.textContent="✓✓";stamp.append(" ",checks);}
      message.append(body,stamp);
      area.append(message);
    });
    $$(".conversation-item").forEach(item=>item.classList.toggle("active",item.dataset.chat===name));
    area.scrollTop=area.scrollHeight;
  }
  function openConversation(name){
    renderChat(name);
    $("#conversation-panel").classList.add("is-hidden-mobile");
    $("#conversation-thread").classList.add("is-open-mobile");
  }
  function closeConversation(){
    $("#conversation-panel").classList.remove("is-hidden-mobile");
    $("#conversation-thread").classList.remove("is-open-mobile");
  }
  $$(".conversation-item").forEach(item=>item.addEventListener("click",()=>openConversation(item.dataset.chat)));
  $("#thread-back").addEventListener("click",closeConversation);
  $("#new-message").addEventListener("click",()=>toast("La recherche de nouveaux contacts sera connectée dans la prochaine version."));
  $("#thread-info").addEventListener("click",()=>toast("Profil du contact — aperçu de démonstration."));
  $("#compose-attach").addEventListener("click",()=>toast("Le partage de fichiers sera disponible avec le backend."));
  $("#compose-emoji").addEventListener("click",()=>{$("#chat-input").value += " 😊";$("#chat-input").focus();});
  $("#conversation-search").addEventListener("input",(event)=>{
    const term=event.target.value.trim().toLocaleLowerCase("fr");
    $$(".conversation-item").forEach(item=>item.hidden=!item.textContent.toLocaleLowerCase("fr").includes(term));
  });
  $("#chat-form").addEventListener("submit",(event)=>{
    event.preventDefault();
    const input=$("#chat-input");
    const value=input.value.trim();
    if(!value)return;
    const message=document.createElement("div");
    message.className="message sent message-enter";
    const body=document.createElement("span");body.textContent=value;
    const stamp=document.createElement("small");stamp.textContent=new Intl.DateTimeFormat("fr-FR",{hour:"2-digit",minute:"2-digit"}).format(new Date());
    const checks=document.createElement("b");checks.className="message-check";checks.textContent="✓";
    stamp.append(" ",checks);message.append(body,stamp);
    $("#chat-messages").append(message);
    input.value="";
    $("#chat-messages").scrollTo({top:$("#chat-messages").scrollHeight,behavior:"smooth"});
  });

  function filterPeople() {
    const term = $("#people-search").value.trim().toLocaleLowerCase("fr");
    $$(".person-card").forEach((card) => {
      card.hidden = !card.textContent.toLocaleLowerCase("fr").includes(term);
    });
  }
  $("#people-search-button").addEventListener("click", filterPeople);
  $("#people-search").addEventListener("keydown", (event) => { if (event.key === "Enter") filterPeople(); });
  $("#global-search").addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    const query = event.target.value.trim();
    if (!query) return;
    navigate("explore");
    $("#people-search").value = query;
    filterPeople();
    searchDrawer.hidden = true;
    $("#search-toggle").setAttribute("aria-expanded", "false");
  });
  $("#feed-filter").addEventListener("click", () => toast("Le fil affiche les publications les plus récentes."));
  $("#composer-dialog").addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();