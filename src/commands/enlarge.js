const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('enlarge')
        .setDescription('Enlarge a custom emoji')
        .addStringOption(option => 
            option.setName('emoji')
                .setDescription('The emoji to enlarge')
                .setRequired(true)),
    async execute(interaction) {
        const emojiInput = interaction.options.getString('emoji');
        
        // Matches <:name:id> or <a:name:id>
        const customEmojiRegex = /<(a?):(\w+):(\d+)>/;
        const match = emojiInput.match(customEmojiRegex);

        if (!match) {
             return interaction.reply({ content: '❌ Please provide a valid custom emoji.', ephemeral: true });
        }

        const isAnimated = !!match[1];
        const id = match[3];
        const url = `https://cdn.discordapp.com/emojis/${id}.${isAnimated ? 'gif' : 'png'}?size=4096`;

        const embed = new EmbedBuilder()
            .setImage(url)
            .setColor(0x0099FF)
            .setFooter({ text: `Enlarged by ${interaction.user.tag}` });

        await interaction.reply({ embeds: [embed] });
    },
};
