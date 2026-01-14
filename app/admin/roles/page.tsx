"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Plus, Edit, Trash2, Users, Building2, Truck, UserCog } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AdminLayout } from "@/components/admin/admin-layout"
import { useAuth } from "@/context/auth-context"
import { useToast } from "@/hooks/use-toast"

interface Role {
  id: string
  name: string
  description: string
  userCount: number
  permissions: string[]
  isSystem: boolean
}

interface Permission {
  id: string
  name: string
  description: string
  category: string
}

const allPermissions: Permission[] = [
  {
    id: "manage_products",
    name: "Manage Products",
    description: "Create, edit, delete products",
    category: "Products",
  },
  { id: "view_products", name: "View Products", description: "View product listings", category: "Products" },
  { id: "manage_orders", name: "Manage Orders", description: "Process and update orders", category: "Orders" },
  { id: "view_orders", name: "View Orders", description: "View order details", category: "Orders" },
  { id: "manage_customers", name: "Manage Customers", description: "Manage customer accounts", category: "Users" },
  { id: "view_customers", name: "View Customers", description: "View customer information", category: "Users" },
  { id: "manage_vendors", name: "Manage Vendors", description: "Add, edit, remove vendors", category: "Users" },
  { id: "manage_riders", name: "Manage Riders", description: "Add, edit, remove riders", category: "Users" },
  { id: "view_reports", name: "View Reports", description: "Access analytics and reports", category: "Reports" },
  { id: "manage_coupons", name: "Manage Coupons", description: "Create and manage coupons", category: "Marketing" },
  { id: "manage_settings", name: "Manage Settings", description: "Change system settings", category: "Settings" },
  { id: "manage_roles", name: "Manage Roles", description: "Create and edit roles", category: "Settings" },
  { id: "view_deliveries", name: "View Deliveries", description: "View delivery requests", category: "Deliveries" },
  {
    id: "update_delivery_status",
    name: "Update Delivery Status",
    description: "Update delivery status",
    category: "Deliveries",
  },
  {
    id: "manage_notifications",
    name: "Manage Notifications",
    description: "Send notifications",
    category: "Marketing",
  },
]

const initialRoles: Role[] = [
  {
    id: "role-admin",
    name: "Administrator",
    description: "Full access to all features",
    userCount: 2,
    permissions: ["all"],
    isSystem: true,
  },
  {
    id: "role-customer",
    name: "Customer",
    description: "Standard customer account",
    userCount: 12543,
    permissions: ["view_products", "view_orders"],
    isSystem: true,
  },
  {
    id: "role-vendor",
    name: "Vendor",
    description: "Medical shop/pharmacy owner",
    userCount: 45,
    permissions: ["manage_products", "view_products", "manage_orders", "view_orders", "view_reports"],
    isSystem: true,
  },
  {
    id: "role-rider",
    name: "Rider",
    description: "Delivery personnel",
    userCount: 28,
    permissions: ["view_deliveries", "update_delivery_status"],
    isSystem: true,
  },
  {
    id: "role-manager",
    name: "Manager",
    description: "Limited admin access",
    userCount: 5,
    permissions: ["view_products", "manage_orders", "view_orders", "view_customers", "view_reports"],
    isSystem: false,
  },
]

export default function AdminRolesPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [roles, setRoles] = useState<Role[]>(initialRoles)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    permissions: [] as string[],
  })

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/login")
    }
  }, [user, router])

  const handleAddRole = () => {
    const newRole: Role = {
      id: `role-${Date.now()}`,
      name: formData.name,
      description: formData.description,
      permissions: formData.permissions,
      userCount: 0,
      isSystem: false,
    }
    setRoles((prev) => [...prev, newRole])
    toast({ title: "Role created successfully" })
    setIsAddDialogOpen(false)
    resetForm()
  }

  const handleUpdateRole = () => {
    if (!editingRole) return
    setRoles((prev) =>
      prev.map((r) =>
        r.id === editingRole.id
          ? { ...r, name: formData.name, description: formData.description, permissions: formData.permissions }
          : r,
      ),
    )
    toast({ title: "Role updated successfully" })
    setEditingRole(null)
    resetForm()
  }

  const handleDeleteRole = (role: Role) => {
    if (role.isSystem) {
      toast({ title: "Cannot delete system role", variant: "destructive" })
      return
    }
    setRoles((prev) => prev.filter((r) => r.id !== role.id))
    toast({ title: "Role deleted successfully" })
  }

  const togglePermission = (permissionId: string) => {
    setFormData((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(permissionId)
        ? prev.permissions.filter((p) => p !== permissionId)
        : [...prev.permissions, permissionId],
    }))
  }

  const resetForm = () => {
    setFormData({ name: "", description: "", permissions: [] })
  }

  const openEditDialog = (role: Role) => {
    setFormData({
      name: role.name,
      description: role.description,
      permissions: role.permissions,
    })
    setEditingRole(role)
  }

  const getRoleIcon = (roleName: string) => {
    switch (roleName.toLowerCase()) {
      case "customer":
        return <Users className="h-4 w-4" />
      case "vendor":
        return <Building2 className="h-4 w-4" />
      case "rider":
        return <Truck className="h-4 w-4" />
      default:
        return <UserCog className="h-4 w-4" />
    }
  }

  const permissionCategories = [...new Set(allPermissions.map((p) => p.category))]

  if (!user || user.role !== "admin") return null

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Roles & Permissions</h1>
            <p className="text-muted-foreground">Manage user roles and their permissions</p>
          </div>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Create Role
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {roles.slice(0, 4).map((role) => (
            <Card key={role.id}>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  {getRoleIcon(role.name)}
                  <CardTitle className="text-sm font-medium">{role.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{role.userCount.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">users</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Roles</CardTitle>
            <CardDescription>Configure permissions for each user role</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Role</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Users</TableHead>
                  <TableHead>Permissions</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roles.map((role) => (
                  <TableRow key={role.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                          {getRoleIcon(role.name)}
                        </div>
                        <span className="font-medium">{role.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{role.description}</TableCell>
                    <TableCell>{role.userCount.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {role.permissions.includes("all") ? (
                          <Badge variant="secondary">All Permissions</Badge>
                        ) : (
                          role.permissions.slice(0, 2).map((p) => (
                            <Badge key={p} variant="outline" className="text-xs">
                              {p.replace(/_/g, " ")}
                            </Badge>
                          ))
                        )}
                        {role.permissions.length > 2 && !role.permissions.includes("all") && (
                          <Badge variant="outline" className="text-xs">
                            +{role.permissions.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={role.isSystem ? "secondary" : "default"}>
                        {role.isSystem ? "System" : "Custom"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => openEditDialog(role)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        {!role.isSystem && (
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteRole(role)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Add/Edit Role Dialog */}
        <Dialog
          open={isAddDialogOpen || !!editingRole}
          onOpenChange={(open) => {
            if (!open) {
              setIsAddDialogOpen(false)
              setEditingRole(null)
              resetForm()
            }
          }}
        >
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingRole ? "Edit Role" : "Create New Role"}</DialogTitle>
              <DialogDescription>
                {editingRole ? "Update role permissions" : "Create a new role with custom permissions"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Role Name</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Manager"
                    disabled={editingRole?.isSystem}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Input
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Role description"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label>Permissions</Label>
                <Tabs defaultValue={permissionCategories[0]}>
                  <TabsList className="flex flex-wrap h-auto gap-1">
                    {permissionCategories.map((category) => (
                      <TabsTrigger key={category} value={category} className="text-xs">
                        {category}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {permissionCategories.map((category) => (
                    <TabsContent key={category} value={category} className="mt-4">
                      <div className="space-y-3">
                        {allPermissions
                          .filter((p) => p.category === category)
                          .map((permission) => (
                            <div
                              key={permission.id}
                              className="flex items-center justify-between rounded-lg border p-3"
                            >
                              <div className="space-y-0.5">
                                <div className="font-medium">{permission.name}</div>
                                <div className="text-xs text-muted-foreground">{permission.description}</div>
                              </div>
                              <Checkbox
                                checked={formData.permissions.includes(permission.id)}
                                onCheckedChange={() => togglePermission(permission.id)}
                              />
                            </div>
                          ))}
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setIsAddDialogOpen(false)
                  setEditingRole(null)
                  resetForm()
                }}
              >
                Cancel
              </Button>
              <Button onClick={editingRole ? handleUpdateRole : handleAddRole}>
                {editingRole ? "Update" : "Create"} Role
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  )
}
