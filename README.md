# 🚀 Emoji Manager

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **Curate. Express. Analyze.**  
> The ultimate Discord bot for managing your server's expression. Effortlessly steal emojis from other servers, automatically resize images to fit Discord's strict limits, and track which emojis your community loves the most.

## ✨ Features

- **🕵️ Steal & Copy:** See an emoji you like? One command adds it to your server instantly.
- **🖼️ Auto-Resize:** Upload any image (URL or attachment). The bot automatically resizes it to fit Discord's 256KB/128x128px requirements before uploading.
- **📊 Usage Analytics:** Tracks every emoji sent in your server. Find out which emojis are the "GOATs" and which are gathering dust.
- **⚡ Seamless Integration:** Built with `discord.js` v14 for speed and reliability.

## 🛠️ Setup & Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/ramkrishna-js/Emoji-Management.git
    cd Emoji-Management
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure environment:**
    Create a `.env` file in the root directory:
    ```env
    TOKEN=your_discord_bot_token_here
    CLIENT_ID=your_bot_client_id
    ```

4.  **Run the bot:**
    ```bash
    node src/index.js
    ```

## 🎮 Commands

### Management
- `/steal <emoji_or_url> [name]` - Add an emoji to your server from another server or URL.
- `/upload <attachment> [name]` - Upload an image file as a new emoji.
- `/remove <emoji_name_or_id>` - Delete an existing emoji from the server.

### Information
- `/stats` - View the leaderboard of most used emojis.
- `/info <emoji>` - Get detailed metadata (author, creation date, ID) for a specific emoji.

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.