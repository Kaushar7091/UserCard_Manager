let form = document.querySelector("form");
let userName = document.querySelector("#name");
let role = document.querySelector("#role");
let bio = document.querySelector("#bio");
let photo = document.querySelector("#photo-url");

const userManager = {
  users: [],
  init() {
    form.addEventListener("submit", this.submitForm.bind(this));
    this.renderUi(); // initial render (optional)
  },
  submitForm(e) {
    e.preventDefault();
    this.addUser();
    form.reset();
  },
  addUser() {
    this.users.push({
      userName: userName.value || "Unknown",
      role: role.value || "N/A",
      bio: bio.value || "",
      photo: photo.value || "",
    });
    this.renderUi();
  },
  renderUi() {
    const container = document.querySelector("#user-cards .grid");
    if (!container) return; // safety check
    container.innerHTML = "";

    // createUserCard now accepts an index
    const createUserCard = (user, index) => {
      const card = document.createElement("div");
      card.className =
        "bg-[#2a2a2a] rounded-xl p-6 flex flex-col items-center text-center shadow-lg";

      const getInitials = (fullName) => {
        if (!fullName) return "U";
        const parts = fullName.trim().split(/\s+/);
        return parts.length > 1
          ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
          : parts[0][0].toUpperCase();
      };

      const initials = getInitials(user.userName);
      const placeholderUrl = `https://placehold.co/96x96/4a5568/ffffff?text=${encodeURIComponent(
        initials
      )}`;
      const finalPhotoUrl = user.photo ? user.photo.trim() : placeholderUrl;

      const imgWrapper = document.createElement("div");
      imgWrapper.className =
        "w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-white";

      const img = document.createElement("img");
      img.src = finalPhotoUrl;
      img.alt = `${user.userName}'s photo`;
      img.className = "w-full h-full object-cover";
      img.onerror = () => {
        img.src = placeholderUrl;
      };
      imgWrapper.appendChild(img);

      const nameEl = document.createElement("h3");
      nameEl.className = "text-xl font-medium text-white";
      nameEl.textContent = user.userName;

      const roleEl = document.createElement("p");
      roleEl.className = "text-sm text-gray-400 mb-2";
      roleEl.textContent = user.role;

      const desc = document.createElement("p");
      desc.className = "text-xs text-gray-500 leading-relaxed";
      desc.textContent = user.bio;

      const removeBtn = document.createElement("button");
      removeBtn.className =
        "mt-4 py-2 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-[#2a2a2a]";
      removeBtn.textContent = "Remove";

      // pass the index into the handler so the correct user is removed
      removeBtn.addEventListener("click", () => this.removeUser(index));

      card.appendChild(imgWrapper);
      card.appendChild(nameEl);
      card.appendChild(roleEl);
      card.appendChild(desc);
      card.appendChild(removeBtn);

      return card;
    };

    this.users.forEach((user, index) => {
      container.appendChild(createUserCard(user, index));
    });
  },
  removeUser(index) {
    this.users.splice(index, 1);
    this.renderUi();
  },
};

userManager.init();
