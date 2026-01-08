const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getTopEmojis } = require('../utils/db');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('stats')
        .setDescription('Show the most used emojis in this server'),
    async execute(interaction) {
        await interaction.deferReply();
        const topEmojis = getTopEmojis(interaction.guildId);

        if (topEmojis.length === 0) {
            return interaction.editReply('No emoji usage stats found yet! Start using some custom emojis.');
        }

        const embed = new EmbedBuilder()
            .setTitle(`📊 Emoji Leaderboard`)
            .setDescription(`Top **${topEmojis.length}** used emojis in **${interaction.guild.name}**`)
            .setColor(0x5865F2)
            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
            .setFooter({ text: 'Emoji Management System', iconURL: interaction.client.user.displayAvatarURL() })
            .setTimestamp();

        let description = '';
        topEmojis.forEach((stat, index) => {
            const guildEmoji = interaction.guild.emojis.cache.get(stat.emoji_id);
            const emojiDisplay = guildEmoji ? guildEmoji.toString() : `:${stat.emoji_name}:`;
            
            // Highlight the top 3
            let rank;
            if (index === 0) rank = '🥇';
            else if (index === 1) rank = '🥈';
            else if (index === 2) rank = '🥉';
            else rank = `#${index + 1}`;

            description += `${rank} **${stat.count} uses** — ${emojiDisplay} (\`${stat.emoji_name}\`)
`;
        });

        embed.addFields({ name: 'Top Emojis', value: description });

        await interaction.editReply({ embeds: [embed] });
    },
};