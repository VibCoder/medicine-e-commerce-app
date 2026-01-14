"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Truck,
  Plus,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Phone,
  Mail,
  Star,
  Bike,
  Car,
  CheckCircle,
  XCircle,
  Circle,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AdminLayout } from "@/components/admin/admin-layout"
import { useAuth } from "@/context/auth-context"
import { useRider, type Rider } from "@/context/rider-context"
import { useToast } from "@/hooks/use-toast"

export default function AdminRidersPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { riders, addRider, updateRider, deleteRider } = useRider()
  const { toast } = useToast()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingRider, setEditingRider] = useState<Rider | null>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [riderToDelete, setRiderToDelete] = useState<Rider | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicleType: "Motorcycle" as Rider["vehicleType"],
    vehicleNumber: "",
  })

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/login")
    }
  }, [user, router])

  const filteredRiders = riders.filter((rider) => {
    const matchesSearch =
      rider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rider.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || rider.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleAddRider = async () => {
    await addRider({
      ...formData,
      isOnline: false,
      isAvailable: false,
      currentLocation: { lat: 40.7128, lng: -74.006 },
      rating: 0,
      totalDeliveries: 0,
      earnings: 0,
      status: "active",
    })
    toast({ title: "Rider added successfully" })
    setIsAddDialogOpen(false)
    resetForm()
  }

  const handleUpdateRider = async () => {
    if (!editingRider) return
    await updateRider(editingRider.id, formData)
    toast({ title: "Rider updated successfully" })
    setEditingRider(null)
    resetForm()
  }

  const handleDeleteRider = async () => {
    if (!riderToDelete) return
    await deleteRider(riderToDelete.id)
    toast({ title: "Rider deleted successfully" })
    setIsDeleteDialogOpen(false)
    setRiderToDelete(null)
  }

  const handleToggleStatus = async (rider: Rider) => {
    const newStatus = rider.status === "active" ? "suspended" : "active"
    await updateRider(rider.id, { status: newStatus })
    toast({ title: `Rider ${newStatus === "active" ? "activated" : "suspended"}` })
  }

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      vehicleType: "Motorcycle",
      vehicleNumber: "",
    })
  }

  const openEditDialog = (rider: Rider) => {
    setFormData({
      name: rider.name,
      email: rider.email,
      phone: rider.phone,
      vehicleType: rider.vehicleType,
      vehicleNumber: rider.vehicleNumber,
    })
    setEditingRider(rider)
  }

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case "Bicycle":
        return <Bike className="h-4 w-4" />
      case "Car":
        return <Car className="h-4 w-4" />
      default:
        return <Truck className="h-4 w-4" />
    }
  }

  if (!user || user.role !== "admin") return null

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Riders Management</h1>
            <p className="text-muted-foreground">Manage delivery riders and their assignments</p>
          </div>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Rider
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Riders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{riders.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Online Now</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">{riders.filter((r) => r.isOnline).length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Available</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-info">
                {riders.filter((r) => r.isOnline && r.isAvailable).length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${riders.reduce((sum, r) => sum + r.earnings, 0).toLocaleString()}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle>All Riders</CardTitle>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search riders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-64 pl-9"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rider</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Stats</TableHead>
                  <TableHead>Availability</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRiders.map((rider) => (
                  <TableRow key={rider.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                          <Truck className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium">{rider.name}</div>
                          <div className="text-xs text-muted-foreground">ID: {rider.id}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-sm">
                          <Mail className="h-3 w-3" />
                          {rider.email}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Phone className="h-3 w-3" />
                          {rider.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getVehicleIcon(rider.vehicleType)}
                        <div>
                          <div className="text-sm">{rider.vehicleType}</div>
                          <div className="text-xs text-muted-foreground">{rider.vehicleNumber}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-warning text-warning" />
                          <span className="text-sm">{rider.rating}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {rider.totalDeliveries} deliveries | ${rider.earnings.toLocaleString()}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Circle
                          className={`h-2 w-2 ${rider.isOnline ? "fill-success text-success" : "fill-muted text-muted"}`}
                        />
                        <span className="text-sm">
                          {rider.isOnline ? (rider.isAvailable ? "Available" : "Busy") : "Offline"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={rider.status === "active" ? "default" : "destructive"}
                        className={
                          rider.status === "active"
                            ? "bg-success/10 text-success"
                            : "bg-destructive/10 text-destructive"
                        }
                      >
                        {rider.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => openEditDialog(rider)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleToggleStatus(rider)}>
                            {rider.status === "active" ? (
                              <>
                                <XCircle className="mr-2 h-4 w-4" />
                                Suspend
                              </>
                            ) : (
                              <>
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Activate
                              </>
                            )}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => {
                              setRiderToDelete(rider)
                              setIsDeleteDialogOpen(true)
                            }}
                            className="text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Add/Edit Rider Dialog */}
        <Dialog
          open={isAddDialogOpen || !!editingRider}
          onOpenChange={(open) => {
            if (!open) {
              setIsAddDialogOpen(false)
              setEditingRider(null)
              resetForm()
            }
          }}
        >
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingRider ? "Edit Rider" : "Add New Rider"}</DialogTitle>
              <DialogDescription>
                {editingRider ? "Update rider information" : "Add a new delivery rider"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="rider@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 234 567 8900"
                />
              </div>
              <div className="space-y-2">
                <Label>Vehicle Type</Label>
                <Select
                  value={formData.vehicleType}
                  onValueChange={(v) => setFormData({ ...formData, vehicleType: v as Rider["vehicleType"] })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Motorcycle">Motorcycle</SelectItem>
                    <SelectItem value="Scooter">Scooter</SelectItem>
                    <SelectItem value="Bicycle">Bicycle</SelectItem>
                    <SelectItem value="Car">Car</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Vehicle Number</Label>
                <Input
                  value={formData.vehicleNumber}
                  onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
                  placeholder="NYC-1234"
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setIsAddDialogOpen(false)
                  setEditingRider(null)
                  resetForm()
                }}
              >
                Cancel
              </Button>
              <Button onClick={editingRider ? handleUpdateRider : handleAddRider}>
                {editingRider ? "Update" : "Add"} Rider
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Rider</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete {riderToDelete?.name}? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleDeleteRider}>
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  )
}
