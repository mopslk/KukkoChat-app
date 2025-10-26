<script setup lang="ts">
import { useUserVM } from '@/presentation/viewmodels/useUserVM';

useHead({
  meta: [
    {
      name    : 'viewport',
      content : 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
    },
  ],
});

const userVM = useUserVM();
onMounted(() => {
  userVM.loadUsers();
});

const isSidebarOpen = ref<boolean>(false);
const selectedChatId = ref<number | null>(null);

const chats = ref([
  {
    id       : 1,
    name     : 'Аркадий Кур',
    online   : true,
    avatar   : '',
    messages : [
      { id: 1, sender: 'them', text: 'Привет! Как дела?', time: '10:30', read: true },
      { id: 2, sender: 'me', text: 'Привет! Всё отлично, спасибо!', time: '10:32', read: true },
      { id: 3, sender: 'them', text: 'Отправлю тебе фото с отпуска', time: '10:33', read: true },
      { id: 4, sender: 'them', type: 'image', url: '@/presentation/assets/placeholder.jpg', time: '10:35', read: true },
      { id: 5, sender: 'me', text: 'Классное фото! Где это?', time: '10:40', read: true },
      { id: 6, sender: 'them', text: 'Привет! Как дела?', time: '10:30', read: true },
      { id: 7, sender: 'me', text: 'Привет! Всё отлично, спасибо!', time: '10:32', read: true },
      { id: 8, sender: 'them', text: 'Отправлю тебе фото с отпуска', time: '10:33', read: true },
      { id: 9, sender: 'them', type: 'image', url: '@/presentation/assets/placeholder.jpg', time: '10:35', read: true },
      { id: 10, sender: 'me', text: 'Классное фото! Где это?', time: '10:40', read: true },
      { id: 11, sender: 'them', text: 'Привет! Как дела?', time: '10:30', read: true },
      { id: 12, sender: 'me', text: 'Привет! Всё отлично, спасибо!', time: '10:32', read: true },
      { id: 13, sender: 'them', text: 'Отправлю тебе фото с отпуска', time: '10:33', read: true },
      { id: 14, sender: 'them', type: 'image', url: '@/presentation/assets/placeholder.jpg', time: '10:35', read: true },
      { id: 15, sender: 'me', text: 'Классное фото! Где это?', time: '10:40', read: true },
      { id: 16, sender: 'them', text: 'Привет! Как дела?', time: '10:30', read: true },
      { id: 17, sender: 'me', text: 'Привет! Всё отлично, спасибо!', time: '10:32', read: true },
      { id: 18, sender: 'them', text: 'Отправлю тебе фото с отпуска', time: '10:33', read: true },
      { id: 19, sender: 'them', type: 'image', url: '@/presentation/assets/placeholder.jpg', time: '10:35', read: true },
      { id: 20, sender: 'me', text: 'Классное фото! Где это?', time: '10:40', read: true },
    ],
  },
]);

onMounted(() => {
  for (let i = 2; i <= 15; i += 1) {
    chats.value.push({
      id       : i,
      name     : `Чат ${i}`,
      online   : i % 3 === 0,
      avatar   : '',
      messages : [
        { id: 1, sender: 'them', text: `Привет из чата ${i}`, time: '09:45', read: true },
        { id: 2, sender: 'me', text: `Ответ на чат ${i}`, time: '09:50', read: true },
      ],
    });
  }
});

const currentChat = computed(() => chats.value.find(chat => chat.id === selectedChatId.value) || null);

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};

const isMobileChatOpen = ref(false);

const selectChat = (chatId: number) => {
  selectedChatId.value = chatId;

  if (window.innerWidth <= 800 && currentChat) {
    isMobileChatOpen.value = true;
  }
};

const adjustTextareaHeight = (event: any) => {
  const textarea = event.target;
  textarea.style.height = 'auto';
  textarea.style.height = `${Math.min(textarea.scrollHeight, 150)}px`;
};

const closeChat = () => {
  isMobileChatOpen.value = false;
  selectedChatId.value = null;
};

const searchQuery = ref<string>('');
</script>

<template>
  <div class="app">
    <div
      v-if="isSidebarOpen"
      class="app__overlay"
      @click="toggleSidebar"
    />

    <div class="layout">
      <section
        class="layout__main-column"
        :class="{ 'mobile-hidden': isMobileChatOpen }"
      >
        <header class="header">
          <button class="header__burger" @click="toggleSidebar">
            <span class="header__icon">
              <img
                src="@/presentation/assets/icons/burger-menu.svg"
                alt="burger"
                draggable="false"
              >
            </span>
          </button>

          <div class="header__search-container">
            <button class="header__search">
              <span class="header__icon header__icon--small">
                <img
                  src="@/presentation/assets/icons/search.svg"
                  alt="search"
                  draggable="false"
                >
              </span>
            </button>

            <div class="header__search-field">
              <span class="header__search-icon">
                <img
                  src="@/presentation/assets/icons/search.svg"
                  alt="search"
                  draggable="false"
                >
              </span>
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Поиск"
                class="header__search-input"
              >
            </div>
          </div>
        </header>
        <section class="chat-list">
          <div
            v-for="chat in chats"
            :key="chat.id"
            class="chat-list__item"
            @click="selectChat(chat.id)"
          >
            <div class="chat-list__avatar-wrapper">
              <div class="chat-list__avatar">
                <div class="chat-list__avatar-placeholder" />
              </div>
              <div
                v-if="chat.online"
                class="chat-list__online-indicator"
              />
            </div>
            <div class="chat-list__content">
              <div class="chat-list__header">
                <span class="chat-list__name">{{ chat.name }}</span>
                <span class="chat-list__time">19:20</span>
              </div>

              <div class="chat-list__message">
                <span class="chat-list__message-text">
                  {{ chat.messages[chat.messages.length - 1]?.text || 'Фото' }}
                </span>
                <!-- Для отправленного сообщения (1 галочка) -->
                <svg
                  class="chat-list__status chat-list__status--single"
                  viewBox="0 0 16 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M1 6L5 10L15 1" stroke="#98B9FF" stroke-width="2" stroke-linecap="round" />
                </svg>

                <!-- Для прочитанного сообщения (2 галочки) -->
                <svg
                  class="chat-list__status chat-list__status--double"
                  viewBox="0 0 20 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M1 6L5 10L15 1" stroke="#98B9FF" stroke-width="2" stroke-linecap="round" />
                  <path d="M6 6L10 10L20 1" stroke="#98B9FF" stroke-width="2" stroke-linecap="round" />
                </svg>
                <span class="chat-list__unread-count">99+</span>
              </div>
            </div>
          </div>
        </section>
      </section>
      <section class="layout__chat-area" :class="{ 'mobile-active': isMobileChatOpen }">
        <div v-if="currentChat" class="chat-header">
          <button
            class="chat-header__back"
            @click="closeChat"
          >
            <img
              src="@/presentation/assets/icons/arrow.svg"
              alt="Back"
              class="chat-header__back-icon"
              draggable="false"
            >
          </button>
          <div class="chat-header__info">
            <div class="chat-header__avatar">
              <div class="avatar-placeholder" />
            </div>
            <div class="chat-header__details">
              <h2 class="chat-header__name">
                {{ currentChat?.name }}
              </h2>
              <p
                class="chat-header__status"
                :class="{ 'online': currentChat?.online }"
              >
                {{ currentChat?.online ? 'online' : 'last seen recently' }}
              </p>
            </div>
          </div>

          <div class="chat-header__actions">
            <button class="chat-header__button">
              <img
                src="@/presentation/assets/icons/search.svg"
                alt="search"
                class="chat-header__icon"
                draggable="false"
              >
            </button>
            <button class="chat-header__button">
              <img
                src="@/presentation/assets/icons/call.svg"
                alt="call"
                class="chat-header__icon"
                draggable="false"
              >
            </button>
            <button class="chat-header__button">
              <img
                src="@/presentation/assets/icons/menu.svg"
                alt="menu"
                class="chat-header__icon"
                draggable="false"
              >
            </button>
          </div>
        </div>

        <div class="chat-messages">
          <div class="message-list">
            <template v-if="currentChat">
              <div
                v-for="message in currentChat.messages"
                :key="message.id"
                class="message"
                :class="{
                  'message--out': message.sender === 'me',
                  'message--in': message.sender === 'them',
                  'message--image': message.type === 'image'
                }"
              >
                <div v-if="!message.type" class="message__bubble">
                  {{ message.text }}
                </div>

                <img
                  v-if="message.type === 'image'"
                  src="@/presentation/assets/kukko.jpg"
                  class="message__image"
                  alt="Image"
                >

                <div class="message__time">
                  {{ message.time }}
                  <svg
                    v-if="message.sender === 'me' && message.read"
                    class="message__read-icon"
                    viewBox="0 0 20 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M1 6L5 10L15 1" stroke="#98B9FF" stroke-width="2" stroke-linecap="round" />
                    <path d="M6 6L10 10L20 1" stroke="#98B9FF" stroke-width="2" stroke-linecap="round" />
                  </svg>
                </div>
              </div>
            </template>

            <div v-else class="message-placeholder">
              <p>Select a chat to start messaging</p>
            </div>
          </div>
        </div>

        <div v-if="currentChat" class="message-input">
          <button class="message-input__attachment">
            <img
              src="@/presentation/assets/icons/attach.svg"
              alt="Attach file"
              draggable="false"
            >
          </button>

          <div class="message-input__field-wrapper">
            <textarea
              class="message-input__field"
              placeholder="Write a message..."
              rows="1"
              @input="adjustTextareaHeight"
            />
          </div>

          <button class="message-input__send">
            <img
              src="@/presentation/assets/icons/send.svg"
              alt="Send message"
              draggable="false"
            >
          </button>
        </div>
      </section>
    </div>
    <aside class="sidebar" :class="{ 'active': isSidebarOpen }">
      <div class="user-profile">
        <div class="avatar" />
        <div class="user-info">
          <h3 class="username">
            Name
          </h3>
          <p class="user-handle">
            @awdathththr21
          </p>
        </div>
      </div>

      <nav class="sidebar-menu">
        <ul>
          <li class="menu-item active">
            <img src="@/presentation/assets/icons/sidebar/account.svg" alt="account" draggable="false">
            <span>Account</span>
          </li>
          <li class="menu-item">
            <img src="@/presentation/assets/icons/sidebar/contacts.svg" alt="contacts" draggable="false">
            <span>Contacts</span>
          </li>
          <li class="menu-item">
            <img src="@/presentation/assets/icons/sidebar/groups.svg" alt="groups" draggable="false">
            <span>Create group</span>
          </li>
          <li class="menu-item">
            <img src="@/presentation/assets/icons/sidebar/settings.svg" alt="settings" draggable="false">
            <span>Settings</span>
          </li>
        </ul>
      </nav>
    </aside>
  </div>
</template>

<style lang="scss" scoped>
.app {
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  background-color: $color-baltic-sea-primary;
  color: $color-alto;
  font-family: Inter, sans-serif;
  -webkit-tap-highlight-color: transparent;

  &__overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 99;
    animation: fadeIn 0.2s ease;
    will-change: opacity;
  }
}

.layout {
  display: flex;
  overflow: hidden;

  &__main-column {
    display: flex;
    flex-direction: column;
    min-width: 320px;
    width: 100%;
    border-right: 1px solid $color-baltic-sea-primary;
  }

  &__chat-area {
    display: none;
    flex-direction: column;
    background: $color-baltic-sea-dark;
    width: 100%;
  }
}

.header {
  position: sticky;
  height: 80px;
  top: 0;
  z-index: 10;

  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;

  border-bottom: $color-baltic-sea-dark 1px solid;
  user-select: none;

  &__burger, &__search {
    width: 92px;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__icon {
    width: 40px;
    height: 40px;
    display: inline-block;

    &--small {
      width: 27px;
      height: 27px;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }

  &__search-container {
    display: flex;
    align-items: center;
  }

  &__search-field {
    display: none;
    align-items: center;
    background: $color-baltic-sea-dark;
    border-radius: 20px;
    padding: 8px 16px;
    width: 200px;
  }

  &__search-icon {
    width: 18px;
    height: 18px;
    margin-right: 8px;
    display: flex;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }

  &__search-input {
    background: transparent;
    border: none;
    color: $color-alto;
    font-size: 14px;
    width: 100%;
    outline: none;

    &::placeholder {
      color: $color-gray;
    }
  }
}

.chat-list {
  overflow-y: auto;
  width: 100%;
  scrollbar-width: thin;
  transition: scrollbar-color 0.3s ease;
  scrollbar-color: $color-gray transparent;
  scrollbar-face-color: $color-gray;
  scrollbar-track-color: $color-baltic-sea-dark;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background: $color-gray;
    border-radius: 3px;
  }

  &__item {
    height: 82px;
    padding: 0 16px;
    display: flex;
    align-items: center;
    cursor: pointer;
    transition: background-color 0.2s;
    user-select: none;

    &:hover {
      background-color: $color-baltic-sea-dark;
    }
  }

  &__avatar-wrapper {
    position: relative;
    margin-right: 16px;
    width: 60px;
    height: 60px;
  }

  &__avatar {
    width: 100%;
    height: 100%;

    &-placeholder {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background-color: $color-alto;
    }
  }

  &__online-indicator {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background-color: $color-mountain-meadow;
    border: 1px solid $color-baltic-sea-primary;
    z-index: 2;
  }

  &__content {
    flex: 1;
    min-width: 0;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }

  &__name {
    font-weight: 700;
    font-size: 18px;
    color: $color-alto;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 80%;
  }

  &__time {
    font-size: 14px;
    color: $color-gray;
  }

  &__message {
    display: flex;
    align-items: center;

    &-text {
      font-size: 16px;
      color: $color-gray;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex: 1;
      min-width: 0;
      padding-right: 8px;
    }
  }

  &__status {
    flex-shrink: 0;
    margin-right: 6px;
    display: inline-flex;
    align-items: center;

    &--single { width: 16px; height: 12px; }
    &--double { width: 18px; height: 12px; }
  }

  &__unread-count {
    flex-shrink: 0;
    background-color: $color-anakiwa;
    color: $color-bastille;
    font-size: 12px;
    font-weight: bold;
    border-radius: 10px;
    padding: 4px 8px;
    min-width: 20px;
    text-align: center;
  }
}

.sidebar {
  width: 352px;
  max-width: 90%;
  min-width: 210px;
  height: 100vh;
  background: $color-baltic-sea-dark;
  display: flex;
  flex-direction: column;

  position: fixed;
  left: -352px;
  top: 0;
  bottom: 0;
  transition: transform 0.3s ease;
  z-index: 100;
  box-shadow: -2px 0 10px rgba(0,0,0,0.1);

  will-change: transform;

  &.active {
    transform: translateX(352px);
  }

  .user-profile {
    height: 204px;
    display: flex;
    flex-direction: column;
    padding: 27px;
    gap: 12px;
    background-color: $color-bastille;

    .avatar {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background-color: $color-alto;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .user-info {
      .username {
        margin: 0;
        font-size: 24px;
        font-weight: 600;
        color: $color-alto;
      }

      .user-handle {
        margin: 2px 0 0;
        font-size: 20px;
        color: $color-gray;
      }
    }
  }

  .sidebar-menu {
    user-select: none;

    ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .menu-item {
      padding: 12px 20px;
      display: flex;
      align-items: center;
      gap: 24px;
      cursor: pointer;
      transition: background 0.2s;

      &:hover {
        background: $color-baltic-sea-primary;
      }

      img {
        width: 28px;
        height: 28px;
      }

      span {
        font-size: 20px;
        color: $color-alto;
      }
    }
  }
}

.chat-header {
  height: 80px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  background: $color-bastille;
  border-bottom: $color-baltic-sea-dark 1px solid;
  position: sticky;
  top: 0;
  z-index: 10;
  flex-shrink: 0;
  user-select: none;

  &__info {
    display: flex;
    align-items: center;
    gap: 15px;
    max-width: 70%;
  }

  &__avatar {
    width: 50px;
    height: 50px;
    position: relative;

    .avatar-placeholder {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: $color-alto;
    }
  }

  &__details {
    overflow: hidden;
    user-select: none;
  }

  &__name {
    font-size: 18px;
    font-weight: 700;
    color: $color-alto;
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__status {
    font-size: 14px;
    color: $color-mountain-meadow;
    margin: 4px 0 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__actions {
    display: flex;
    gap: 8px;
  }

  &__button {
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 8px;
    border-radius: 50%;
    transition: background-color 0.2s;
    user-select: none;

    &:hover {
      background: $color-baltic-sea-primary;
    }
  }

  &__icon {
    width: 24px;
    max-width: 24px;
    min-height: 24px;
    max-height: 24px;
    display: block;
  }
}

.chat-messages {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}

.message-list {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;

  scrollbar-width: thin;
  transition: scrollbar-color 0.3s ease;
  scrollbar-color: $color-gray transparent;
  scrollbar-face-color: $color-gray;
  scrollbar-track-color: $color-baltic-sea-dark;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background: $color-gray;
    border-radius: 3px;
  }
}

.message-placeholder {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;

  p {
    color: $color-gray;
    font-size: 18px;
    text-align: center;
    max-width: 300px;
  }
}

.message {
  max-width: 80%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  animation: fadeInMessage 0.3s ease;

  &--out {
    align-self: flex-end;
    align-items: flex-end;

    .message__bubble {
      background-color: $color-anakiwa;
      color: $color-bastille;
      border-radius: 18px 18px 0 18px;
    }

    .message__time {
      justify-content: flex-end;
    }
  }

  &--in {
    align-self: flex-start;

    .message__bubble {
      background-color: $color-bastille;
      border-radius: 18px 18px 18px 0;
    }
  }

  &--image {
    max-width: 100%;
  }

  &__bubble {
    padding: 12px 16px;
    color: $color-alto;
    font-size: 16px;
    line-height: 1.4;
    word-break: break-word;
  }

  &__image {
    max-width: 300px;
    max-height: 300px;
    border-radius: 12px;
    object-fit: cover;
  }

  &__time {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 12px;
    color: $color-gray;
    margin-top: 5px;
  }

  &__read-icon {
    width: 16px;
    height: 12px;
  }
}

.message-placeholder {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;

  p {
    color: $color-gray;
    font-size: 18px;
    text-align: center;
    max-width: 300px;
  }
}

.message-input {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 12px;
  background: $color-bastille;
  border-top: 1px solid $color-baltic-sea-primary;
  position: sticky;
  bottom: 0;
  z-index: 10;
  min-height: 64px;
  transition: all 0.3s ease;

  &__attachment,
  &__send {
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    cursor: pointer;
    border-radius: 50%;
    transition: transform 0.2s ease, background-color 0.2s ease;
    transform: scale(1);

    &:hover {
      background: $color-baltic-sea-primary;
    }

    &:active {
      transform: scale(0.9);
    }

    img {
      width: 24px;
      height: 24px;
      object-fit: contain;
    }
  }

  &__field-wrapper {
    flex: 1;
    background: $color-baltic-sea-dark;
    border-radius: 24px;
    padding: 10px 16px;
    min-height: 48px;
    display: flex;
    align-items: center;
  }

  &__field {
    width: 100%;
    background: transparent;
    border: none;
    color: $color-alto;
    font-size: 16px;
    resize: none;
    max-height: 150px;
    overflow-y: auto;
    outline: none;
    font-family: inherit;
    line-height: 1.4;

    &::placeholder {
      color: $color-gray;
    }

    scrollbar-width: thin;
    scrollbar-color: $color-gray $color-baltic-sea-dark;

    &::-webkit-scrollbar {
      width: 4px;
    }

    &::-webkit-scrollbar-track {
      background: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background: $color-gray;
      border-radius: 2px;
    }
  }
}

/* Анимация для сообщений */
@keyframes fadeInMessage {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (min-width: 801px) {
  .layout {
    &__sidebar-column {
      max-width: 440px;
    }

    &__main-column {
      max-width: 440px;
    }

    &__chat-area {
      display: flex;
    }

  }

  .chat-header__back {
    display: none;
  }

  .header {
    &__search-field {
      display: flex;
    }

    &__search {
      display: none;
    }

    &__search-container {
      margin-right: 20px;
    }
  }
}

@media (max-width: 800px) {
  .layout {
    position: relative;
    overflow: hidden;
  }

  .layout__main-column {
    display: flex;
    width: 100%;
    transition: transform 0.3s ease;

    &.mobile-hidden {
      transform: translateX(-100%);
    }
  }

  .layout__chat-area {
    display: flex;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    z-index: 15;

    &.mobile-active {
      transform: translateX(0);
    }
  }

  .chat-header {
    gap: 20px;

    &__back {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: transparent;
      border: none;
      cursor: pointer;
      margin-right: 8px;

      &-icon {
        min-width: 24px;
        max-width: 24px;
        min-height: 24px;
        max-height: 24px;
      }
    }

    &__info {
      max-width: 60%;
    }
  }

  .message-input {
    padding: 8px 12px;
    min-height: 60px;

    &__attachment,
    &__send {
      width: 36px;
      height: 36px;

      img {
        width: 20px;
        height: 20px;
      }
    }

    &__field-wrapper {
      padding: 8px 12px;
      min-height: 40px;
    }
  }
}

@media (max-width: 440px) {
  .sidebar {
    width: 70%;
    left: -70%;

    &.active {
      transform: translateX(70vw);
    }
  }
}

</style>
