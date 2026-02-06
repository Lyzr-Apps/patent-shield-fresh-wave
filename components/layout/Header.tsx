'use client'

import { FiUser, FiBell } from 'react-icons/fi'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export function Header() {
  return (
    <header className="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6">
      {/* Client Selector */}
      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-400">Client:</span>
        <Select defaultValue="acme-corp">
          <SelectTrigger className="w-64 bg-gray-800 border-gray-700">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="acme-corp">Acme Corporation</SelectItem>
            <SelectItem value="tech-innovations">Tech Innovations Inc.</SelectItem>
            <SelectItem value="green-energy">Green Energy Solutions</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <FiBell className="w-5 h-5 text-gray-400" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </Button>

        {/* User Profile */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
            <FiUser className="w-4 h-4 text-white" />
          </div>
          <div className="text-sm">
            <div className="text-white font-medium">Admin User</div>
            <div className="text-gray-400 text-xs">admin@acme.com</div>
          </div>
        </div>
      </div>
    </header>
  )
}
