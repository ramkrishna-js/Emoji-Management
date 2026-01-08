const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { resizeImage } = require('../utils/image');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('upload')
        .setDescription('Upload an image attachment as an emoji')
        .addAttachmentOption(option => 
            option.setName('image')
                .setDescription('The image to upload')
                .setRequired(true))
        .addStringOption(option => 
            option.setName('name')
                .setDescription('Name for the new emoji')
                .setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageEmojisAndStickers),
    async execute(interaction) {
        await interaction.deferReply();

        const attachment = interaction.options.getAttachment('image');
        const name = interaction.options.getString('name');

        // Basic validation
        if (!attachment.contentType.startsWith('image/')) {
            return interaction.editReply('Please upload a valid image file.');
        }

        try {
            // Fetch image
            const response = await fetch(attachment.url);
            if (!response.ok) throw new Error('Failed to download attachment.');
            const arrayBuffer = await response.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);

            // Resize image
            const resizedBuffer = await resizeImage(buffer);

            // Create emoji
            const emoji = await interaction.guild.emojis.create({ attachment: resizedBuffer, name: name });

            await interaction.editReply(`Successfully uploaded ${emoji}!`);
        } catch (error) {
            console.error(error);
            await interaction.editReply(`Failed to upload emoji: ${error.message}`);
        }
    },
};
