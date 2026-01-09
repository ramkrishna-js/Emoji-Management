const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('rename')
        .setDescription('Rename an existing emoji')
        .addStringOption(option => 
            option.setName('emoji')
                .setDescription('The emoji to rename')
                .setRequired(true))
        .addStringOption(option => 
            option.setName('new_name')
                .setDescription('The new name')
                .setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageEmojisAndStickers),
    async execute(interaction) {
        const emojiInput = interaction.options.getString('emoji');
        const newName = interaction.options.getString('new_name');

        const match = emojiInput.match(/:(\d+)>/);
        const emojiId = match ? match[1] : emojiInput;

        const emoji = interaction.guild.emojis.cache.get(emojiId);

        if (!emoji) {
            return interaction.reply({ content: '❌ Emoji not found in this server.', ephemeral: true });
        }

        try {
            const oldName = emoji.name;
            await emoji.edit({ name: newName });
            await interaction.reply(`✅ Renamed emoji from ⁠`${oldName}⁠` to ⁠`${newName}⁠`.`);
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: '❌ Failed to rename emoji. Check my permissions.', ephemeral: true });
        }
    },
};
