const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('list')
        .setDescription('List all emojis in this server'),
    async execute(interaction) {
        const emojis = interaction.guild.emojis.cache;

        if (emojis.size === 0) {
            return interaction.reply('This server has no emojis.');
        }

        const staticEmojis = emojis.filter(e => !e.animated).map(e => e.toString()).join(' ');
        const animatedEmojis = emojis.filter(e => e.animated).map(e => e.toString()).join(' ');

        const embed = new EmbedBuilder()
            .setTitle(`Server Emojis (${emojis.size})`)
            .setColor(0x0099FF);

        if (staticEmojis) {
             // Simple truncation to avoid errors (field value max 1024)
            const val = staticEmojis.length > 1024 ? staticEmojis.substring(0, 1021) + '...' : staticEmojis;
            embed.addFields({ name: 'Static', value: val });
        }

        if (animatedEmojis) {
             const val = animatedEmojis.length > 1024 ? animatedEmojis.substring(0, 1021) + '...' : animatedEmojis;
             embed.addFields({ name: 'Animated', value: val });
        }

        await interaction.reply({ embeds: [embed] });
    },
};
