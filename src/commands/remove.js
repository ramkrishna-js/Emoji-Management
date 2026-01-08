const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('remove')
        .setDescription('Delete an emoji from the server')
        .addStringOption(option => 
            option.setName('emoji')
                .setDescription('The emoji to delete (name or select it)')
                .setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageEmojisAndStickers),
    async execute(interaction) {
        await interaction.deferReply();

        const emojiInput = interaction.options.getString('emoji');
        let targetEmoji;

        // Try to find by ID from custom emoji string <a:name:id>
        const match = emojiInput.match(/:(\d+)>/);
        if (match) {
            targetEmoji = interaction.guild.emojis.cache.get(match[1]);
        } else {
            // Try to find by name (case insensitive)
            targetEmoji = interaction.guild.emojis.cache.find(e => e.name.toLowerCase() === emojiInput.toLowerCase());
        }

        if (!targetEmoji) {
            return interaction.editReply('❌ Could not find that emoji. Please make sure I have access to it.');
        }

        try {
            const name = targetEmoji.name;
            await targetEmoji.delete(`Removed by ${interaction.user.tag}`);

            const embed = new EmbedBuilder()
                .setTitle('🗑️ Emoji Deleted')
                .setDescription(`Successfully removed **${name}** from the server.`)
                .setColor(0xFF0000)
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply(`❌ Failed to delete emoji: ${error.message}`);
        }
    },
};
