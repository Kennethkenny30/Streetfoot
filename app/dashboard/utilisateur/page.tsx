"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Ticket, Trophy, Eye, MessageSquare, Calendar, MapPin, Users, Star, Download, Share2 } from "lucide-react"
import { mockUserProfile, mockTickets, mockFollowedTournaments } from "@/lib/mock-data/utilisateur-data"
import { useLanguage } from "@/lib/stores/language-store"

export default function UtilisateurDashboard() {
  const { t } = useLanguage()
  const profile = mockUserProfile

  const statCards = [
    {
      title: t("dashboard.utilisateur.stats.tickets"),
      value: profile.stats.ticketsPurchased,
      icon: Ticket,
      color: "text-blue-600",
    },
    {
      title: t("dashboard.utilisateur.stats.attended"),
      value: profile.stats.matchesAttended,
      icon: Trophy,
      color: "text-green-600",
    },
    {
      title: t("dashboard.utilisateur.stats.watched"),
      value: profile.stats.livesWatched,
      icon: Eye,
      color: "text-purple-600",
    },
    {
      title: t("dashboard.utilisateur.stats.comments"),
      value: profile.stats.commentsPosted,
      icon: MessageSquare,
      color: "text-orange-600",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
              <Avatar className="h-24 w-24">
                <AvatarImage src={profile.avatar || "/placeholder.svg"} alt={profile.name} />
                <AvatarFallback>
                  {profile.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-bold">{profile.name}</h1>
                  <Badge variant="secondary" className="gap-1">
                    <Star className="h-3 w-3" />
                    {t("dashboard.utilisateur.fanLevel")}
                  </Badge>
                </div>
                <p className="text-muted-foreground flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {profile.city}
                </p>
                <p className="text-sm">{profile.bio}</p>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {profile.badges.map((badge) => (
                    <Badge key={badge.id} variant="outline" className="gap-1">
                      <span>{badge.icon}</span>
                      {badge.name}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button variant="outline">{t("dashboard.utilisateur.editProfile")}</Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="tickets" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tickets">{t("dashboard.utilisateur.tabs.tickets")}</TabsTrigger>
          <TabsTrigger value="tournaments">{t("dashboard.utilisateur.tabs.tournaments")}</TabsTrigger>
          <TabsTrigger value="favorites">{t("dashboard.utilisateur.tabs.favorites")}</TabsTrigger>
        </TabsList>

        {/* Tickets Tab */}
        <TabsContent value="tickets" className="space-y-4">
          <div className="grid gap-4">
            {mockTickets.map((ticket, index) => (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row gap-4 justify-between">
                      <div className="space-y-3 flex-1">
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={
                              ticket.status === "valid"
                                ? "default"
                                : ticket.status === "used"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {ticket.status === "valid"
                              ? t("dashboard.utilisateur.ticket.valid")
                              : ticket.status === "used"
                                ? t("dashboard.utilisateur.ticket.used")
                                : t("dashboard.utilisateur.ticket.expired")}
                          </Badge>
                          <span className="text-sm text-muted-foreground">{ticket.tournament}</span>
                        </div>

                        <div>
                          <h3 className="font-semibold text-lg">
                            {ticket.homeTeam} vs {ticket.awayTeam}
                          </h3>
                          <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(ticket.date).toLocaleDateString("fr-FR")} à {ticket.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {ticket.stadium}
                            </span>
                          </div>
                        </div>

                        <div className="flex gap-4 text-sm">
                          <span>
                            <strong>{t("dashboard.utilisateur.ticket.section")}:</strong> {ticket.section}
                          </span>
                          <span>
                            <strong>{t("dashboard.utilisateur.ticket.row")}:</strong> {ticket.row}
                          </span>
                          <span>
                            <strong>{t("dashboard.utilisateur.ticket.seat")}:</strong> {ticket.seat}
                          </span>
                        </div>

                        <div className="text-lg font-bold text-primary">{ticket.price.toLocaleString()} FCFA</div>
                      </div>

                      <div className="flex flex-col gap-2 items-end justify-between">
                        <div className="bg-muted p-4 rounded-lg">
                          <div className="text-xs text-center mb-2">QR Code</div>
                          <div className="h-24 w-24 bg-white flex items-center justify-center">
                            <div className="text-xs text-center">{ticket.qrCode}</div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Download className="h-4 w-4 mr-1" />
                            {t("dashboard.utilisateur.ticket.download")}
                          </Button>
                          <Button size="sm" variant="outline">
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Tournaments Tab */}
        <TabsContent value="tournaments" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockFollowedTournaments.map((tournament, index) => (
              <motion.div
                key={tournament.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-32 bg-gradient-to-br from-primary to-primary/60 relative">
                    <img
                      src={tournament.logo || "/placeholder.svg"}
                      alt={tournament.name}
                      className="w-full h-full object-cover opacity-30"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <h3 className="text-white font-bold text-xl text-center px-4">{tournament.name}</h3>
                    </div>
                  </div>

                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {tournament.location}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {new Date(tournament.startDate).toLocaleDateString("fr-FR")} -{" "}
                      {new Date(tournament.endDate).toLocaleDateString("fr-FR")}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      {tournament.teamsCount} {t("dashboard.utilisateur.tournament.teams")}
                    </div>

                    {tournament.nextMatch && (
                      <div className="pt-2 border-t">
                        <p className="text-xs text-muted-foreground mb-1">
                          {t("dashboard.utilisateur.tournament.nextMatch")}
                        </p>
                        <p className="text-sm font-semibold">
                          {tournament.nextMatch.homeTeam} vs {tournament.nextMatch.awayTeam}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(tournament.nextMatch.date).toLocaleDateString("fr-FR")} à{" "}
                          {tournament.nextMatch.time}
                        </p>
                      </div>
                    )}

                    <Button className="w-full bg-transparent" variant="outline">
                      {t("dashboard.utilisateur.tournament.viewDetails")}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Favorites Tab */}
        <TabsContent value="favorites" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t("dashboard.utilisateur.favorites.teams")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.favoriteTeams.map((team) => (
                  <Badge key={team} variant="secondary" className="text-sm py-2 px-3">
                    {team}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("dashboard.utilisateur.favorites.players")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.favoritePlayers.map((player) => (
                  <Badge key={player} variant="outline" className="text-sm py-2 px-3">
                    <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                    {player}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
