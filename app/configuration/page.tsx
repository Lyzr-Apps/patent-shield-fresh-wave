'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Sidebar } from '@/components/layout/Sidebar'
import { Header } from '@/components/layout/Header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FiPlus, FiTrash2, FiEdit, FiSave, FiX } from 'react-icons/fi'

export default function ConfigurationPage() {
  const [companyName, setCompanyName] = useState('Acme Corporation')
  const [industry, setIndustry] = useState('Electric Vehicles & Clean Energy')
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [slackNotifications, setSlackNotifications] = useState(false)
  const [severityThreshold, setSeverityThreshold] = useState('medium')

  const [products, setProducts] = useState([
    {
      id: '1',
      name: 'EV Battery Pack',
      description: 'Advanced lithium-ion battery system for electric vehicles',
      technology_tags: ['Battery Technology', 'Power Management', 'Thermal Control'],
    },
    {
      id: '2',
      name: 'AutoPilot System',
      description: 'Autonomous driving and lane detection system',
      technology_tags: ['Computer Vision', 'Machine Learning', 'Sensor Fusion'],
    },
    {
      id: '3',
      name: 'Wireless Charger Pro',
      description: 'High-efficiency wireless charging station',
      technology_tags: ['Wireless Power Transfer', 'Smart Grid', 'IoT'],
    },
  ])

  const [existingPatents, setExistingPatents] = useState([
    {
      patent_number: 'US-2022-0111111',
      title: 'Modular Battery Pack with Integrated Thermal Management',
      filing_date: '2022-03-15',
    },
    {
      patent_number: 'US-2021-0222222',
      title: 'Multi-Camera Sensor Fusion for Autonomous Navigation',
      filing_date: '2021-09-20',
    },
    {
      patent_number: 'US-2023-0333333',
      title: 'Adaptive Wireless Power Transfer System',
      filing_date: '2023-01-10',
    },
  ])

  const [technologyAreas, setTechnologyAreas] = useState([
    { id: 'H01M', name: 'Battery Technology', selected: true },
    { id: 'B60L', name: 'Electric Vehicle Systems', selected: true },
    { id: 'G05D', name: 'Autonomous Control Systems', selected: true },
    { id: 'B60W', name: 'Vehicle Control', selected: true },
    { id: 'H02J', name: 'Power Distribution', selected: true },
    { id: 'H04B', name: 'Wireless Communication', selected: false },
    { id: 'G06N', name: 'Machine Learning', selected: true },
    { id: 'G01S', name: 'Radar/LIDAR Systems', selected: false },
  ])

  const [npeWatchlist, setNpeWatchlist] = useState([
    'TechPatent LLC',
    'Innovation Ventures Holdings',
    'SmartCity Patents LLC',
  ])

  const [newNPE, setNewNPE] = useState('')
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    technology_tags: '',
  })
  const [newPatent, setNewPatent] = useState({
    patent_number: '',
    title: '',
    filing_date: '',
  })

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.description) {
      setProducts([
        ...products,
        {
          id: Date.now().toString(),
          name: newProduct.name,
          description: newProduct.description,
          technology_tags: newProduct.technology_tags.split(',').map((t) => t.trim()),
        },
      ])
      setNewProduct({ name: '', description: '', technology_tags: '' })
    }
  }

  const handleAddPatent = () => {
    if (newPatent.patent_number && newPatent.title && newPatent.filing_date) {
      setExistingPatents([...existingPatents, { ...newPatent }])
      setNewPatent({ patent_number: '', title: '', filing_date: '' })
    }
  }

  const handleAddNPE = () => {
    if (newNPE.trim() && !npeWatchlist.includes(newNPE.trim())) {
      setNpeWatchlist([...npeWatchlist, newNPE.trim()])
      setNewNPE('')
    }
  }

  const handleRemoveNPE = (npe: string) => {
    setNpeWatchlist(npeWatchlist.filter((n) => n !== npe))
  }

  const handleToggleTechnologyArea = (id: string) => {
    setTechnologyAreas(
      technologyAreas.map((area) =>
        area.id === id ? { ...area, selected: !area.selected } : area
      )
    )
  }

  const handleSaveConfiguration = () => {
    console.log('Saving configuration:', {
      companyName,
      industry,
      products,
      existingPatents,
      technologyAreas: technologyAreas.filter((a) => a.selected),
      npeWatchlist,
      notifications: {
        email: emailNotifications,
        slack: slackNotifications,
        severityThreshold,
      },
    })
    // In production, call API to save configuration
  }

  return (
    <div className="flex h-screen bg-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Client Configuration</h1>
              <p className="text-gray-400">
                Configure your company profile, products, and monitoring preferences
              </p>
            </div>
            <Button
              onClick={handleSaveConfiguration}
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              <FiSave className="w-4 h-4 mr-2" />
              Save Configuration
            </Button>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="bg-gray-800 border-gray-700 mb-6">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="patents">Existing Patents</TabsTrigger>
              <TabsTrigger value="technology">Technology Areas</TabsTrigger>
              <TabsTrigger value="watchlist">NPE Watchlist</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Company Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="companyName" className="text-white">
                        Company Name
                      </Label>
                      <Input
                        id="companyName"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="bg-gray-700 border-gray-600 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="industry" className="text-white">
                        Industry
                      </Label>
                      <Input
                        id="industry"
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="bg-gray-700 border-gray-600 text-white"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Products Tab */}
            <TabsContent value="products">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Product Portfolio</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Existing Products */}
                  <div className="space-y-4">
                    {products.map((product) => (
                      <Card key={product.id} className="bg-gray-700 border-gray-600">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h3 className="text-white font-semibold mb-1">{product.name}</h3>
                              <p className="text-sm text-gray-300 mb-2">
                                {product.description}
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {product.technology_tags.map((tag, idx) => (
                                  <span
                                    key={idx}
                                    className="px-2 py-1 text-xs bg-blue-500/10 text-blue-400 rounded"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() =>
                                setProducts(products.filter((p) => p.id !== product.id))
                              }
                              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                            >
                              <FiTrash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Add New Product */}
                  <div className="pt-6 border-t border-gray-700">
                    <h3 className="text-white font-semibold mb-4">Add New Product</h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="space-y-2">
                        <Label className="text-white">Product Name</Label>
                        <Input
                          value={newProduct.name}
                          onChange={(e) =>
                            setNewProduct({ ...newProduct, name: e.target.value })
                          }
                          placeholder="Enter product name"
                          className="bg-gray-700 border-gray-600 text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white">Description</Label>
                        <Input
                          value={newProduct.description}
                          onChange={(e) =>
                            setNewProduct({ ...newProduct, description: e.target.value })
                          }
                          placeholder="Enter product description"
                          className="bg-gray-700 border-gray-600 text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white">Technology Tags (comma-separated)</Label>
                        <Input
                          value={newProduct.technology_tags}
                          onChange={(e) =>
                            setNewProduct({ ...newProduct, technology_tags: e.target.value })
                          }
                          placeholder="e.g., Battery Tech, AI, IoT"
                          className="bg-gray-700 border-gray-600 text-white"
                        />
                      </div>
                      <Button
                        onClick={handleAddProduct}
                        className="bg-blue-500 hover:bg-blue-600 text-white w-full"
                      >
                        <FiPlus className="w-4 h-4 mr-2" />
                        Add Product
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Patents Tab */}
            <TabsContent value="patents">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Existing Patents</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Patents Table */}
                  <Table>
                    <TableHeader>
                      <TableRow className="border-gray-700">
                        <TableHead className="text-gray-400">Patent Number</TableHead>
                        <TableHead className="text-gray-400">Title</TableHead>
                        <TableHead className="text-gray-400">Filing Date</TableHead>
                        <TableHead className="text-gray-400 w-20">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {existingPatents.map((patent, idx) => (
                        <TableRow key={idx} className="border-gray-700">
                          <TableCell className="text-white font-medium">
                            {patent.patent_number}
                          </TableCell>
                          <TableCell className="text-gray-300">{patent.title}</TableCell>
                          <TableCell className="text-gray-300">
                            {new Date(patent.filing_date).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() =>
                                setExistingPatents(
                                  existingPatents.filter((p) => p.patent_number !== patent.patent_number)
                                )
                              }
                              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                            >
                              <FiTrash2 className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  {/* Add New Patent */}
                  <div className="pt-6 border-t border-gray-700">
                    <h3 className="text-white font-semibold mb-4">Add New Patent</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label className="text-white">Patent Number</Label>
                        <Input
                          value={newPatent.patent_number}
                          onChange={(e) =>
                            setNewPatent({ ...newPatent, patent_number: e.target.value })
                          }
                          placeholder="US-2024-0123456"
                          className="bg-gray-700 border-gray-600 text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white">Title</Label>
                        <Input
                          value={newPatent.title}
                          onChange={(e) =>
                            setNewPatent({ ...newPatent, title: e.target.value })
                          }
                          placeholder="Patent title"
                          className="bg-gray-700 border-gray-600 text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white">Filing Date</Label>
                        <Input
                          type="date"
                          value={newPatent.filing_date}
                          onChange={(e) =>
                            setNewPatent({ ...newPatent, filing_date: e.target.value })
                          }
                          className="bg-gray-700 border-gray-600 text-white"
                        />
                      </div>
                    </div>
                    <Button
                      onClick={handleAddPatent}
                      className="bg-blue-500 hover:bg-blue-600 text-white w-full mt-4"
                    >
                      <FiPlus className="w-4 h-4 mr-2" />
                      Add Patent
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Technology Areas Tab */}
            <TabsContent value="technology">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Technology Area Monitoring</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {technologyAreas.map((area) => (
                      <div
                        key={area.id}
                        className="flex items-center justify-between p-4 bg-gray-700 rounded border border-gray-600"
                      >
                        <div>
                          <div className="text-white font-medium">{area.name}</div>
                          <div className="text-sm text-gray-400">{area.id}</div>
                        </div>
                        <Switch
                          checked={area.selected}
                          onCheckedChange={() => handleToggleTechnologyArea(area.id)}
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* NPE Watchlist Tab */}
            <TabsContent value="watchlist">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">NPE Watchlist</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Watchlist Items */}
                  <div className="space-y-2">
                    {npeWatchlist.map((npe, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 bg-gray-700 rounded"
                      >
                        <span className="text-white">{npe}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveNPE(npe)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                        >
                          <FiX className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  {/* Add New NPE */}
                  <div className="pt-6 border-t border-gray-700">
                    <h3 className="text-white font-semibold mb-4">Add to Watchlist</h3>
                    <div className="flex space-x-2">
                      <Input
                        value={newNPE}
                        onChange={(e) => setNewNPE(e.target.value)}
                        placeholder="Enter NPE entity name"
                        className="bg-gray-700 border-gray-600 text-white flex-1"
                        onKeyPress={(e) => e.key === 'Enter' && handleAddNPE()}
                      />
                      <Button
                        onClick={handleAddNPE}
                        className="bg-blue-500 hover:bg-blue-600 text-white"
                      >
                        <FiPlus className="w-4 h-4 mr-2" />
                        Add
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Notification Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Email Notifications */}
                  <div className="flex items-center justify-between p-4 bg-gray-700 rounded">
                    <div>
                      <div className="text-white font-medium">Email Notifications</div>
                      <div className="text-sm text-gray-400">
                        Receive threat alerts via email
                      </div>
                    </div>
                    <Switch
                      checked={emailNotifications}
                      onCheckedChange={setEmailNotifications}
                    />
                  </div>

                  {/* Slack Notifications */}
                  <div className="flex items-center justify-between p-4 bg-gray-700 rounded">
                    <div>
                      <div className="text-white font-medium">Slack Notifications</div>
                      <div className="text-sm text-gray-400">
                        Send alerts to Slack channel
                      </div>
                    </div>
                    <Switch
                      checked={slackNotifications}
                      onCheckedChange={setSlackNotifications}
                    />
                  </div>

                  {/* Severity Threshold */}
                  <div className="space-y-3">
                    <Label className="text-white">Minimum Severity Threshold</Label>
                    <Select value={severityThreshold} onValueChange={setSeverityThreshold}>
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="critical">Critical Only</SelectItem>
                        <SelectItem value="high">High and Above</SelectItem>
                        <SelectItem value="medium">Medium and Above</SelectItem>
                        <SelectItem value="low">All Threats</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-sm text-gray-400">
                      Only send notifications for threats at or above this severity level
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
