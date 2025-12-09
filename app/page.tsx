"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SourdoughCalculator() {
  const [loafSize, setLoafSize] = useState("500")
  const [numLoaves, setNumLoaves] = useState("1")
  const [hydration, setHydration] = useState(75)
  const [starter, setStarter] = useState(15)
  const [salt, setSalt] = useState(2)

  const parsedLoafSize = Math.max(100, Math.min(1000, Number.parseInt(loafSize) || 500))
  const parsedNumLoaves = Math.max(1, Math.min(100, Number.parseInt(numLoaves) || 1))

  // Calculate ingredient amounts
  const totalFlour = parsedLoafSize * parsedNumLoaves
  const totalWater = Math.round(totalFlour * (hydration / 100) * 10) / 10
  const totalStarter = Math.round(totalFlour * (starter / 100) * 10) / 10
  const totalSalt = Math.round(totalFlour * (salt / 100) * 10) / 10

  const handleReset = () => {
    setLoafSize("500")
    setNumLoaves("1")
    setHydration(75)
    setStarter(15)
    setSalt(2)
  }

  return (
    <main className="min-h-screen bg-stone-950 p-4 sm:p-8">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-stone-50 tracking-tight">SOURDOUGH</h1>
          <p className="mt-3 text-stone-400 text-sm tracking-widest uppercase">Recipe Calculator</p>
        </div>

        {/* Input Card */}
        <Card className="mb-6 border-2 border-stone-800 bg-stone-900 shadow-2xl">
          <CardHeader className="border-b-2 border-stone-800 bg-stone-900">
            <CardTitle className="text-stone-50 text-xl tracking-wide">PARAMETERS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            {/* Loaf Size */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="loaf-size" className="text-stone-300 font-bold text-sm tracking-wide">
                  LOAF SIZE (G)
                </Label>
                <span className="text-xl font-bold text-stone-50 font-mono">{parsedLoafSize}</span>
              </div>
              <Input
                id="loaf-size"
                type="text"
                value={loafSize}
                onChange={(e) => setLoafSize(e.target.value)}
                placeholder="500"
                className="border-2 border-stone-700 bg-stone-800 text-stone-50 text-base focus:border-stone-600 font-mono"
              />
              <div className="flex justify-between text-xs text-stone-500">
                <span>100g min</span>
                <span>1000g max</span>
              </div>
            </div>

            {/* Number of Loaves */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="num-loaves" className="text-stone-300 font-bold text-sm tracking-wide">
                  NUMBER OF LOAVES
                </Label>
                <span className="text-xl font-bold text-stone-50 font-mono">{parsedNumLoaves}</span>
              </div>
              <Input
                id="num-loaves"
                type="text"
                value={numLoaves}
                onChange={(e) => setNumLoaves(e.target.value)}
                placeholder="1"
                className="border-2 border-stone-700 bg-stone-800 text-stone-50 text-base focus:border-stone-600 font-mono"
              />
              <div className="flex justify-between text-xs text-stone-500">
                <span>1 min</span>
                <span>100 max</span>
              </div>
            </div>

            {/* Hydration Level */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="hydration" className="text-stone-300 font-bold text-sm tracking-wide">
                  HYDRATION LEVEL
                </Label>
                <span className="text-xl font-bold text-stone-50 font-mono">{hydration}%</span>
              </div>
              <input
                id="hydration"
                type="range"
                min="70"
                max="80"
                value={hydration}
                onChange={(e) => setHydration(Number.parseInt(e.target.value))}
                className="w-full h-2 bg-stone-700 rounded-none appearance-none cursor-pointer accent-stone-300"
              />
              <div className="flex justify-between text-xs text-stone-500">
                <span>70%</span>
                <span>80%</span>
              </div>
            </div>

            {/* Starter Concentration */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="starter" className="text-stone-300 font-bold text-sm tracking-wide">
                  STARTER CONCENTRATION
                </Label>
                <span className="text-xl font-bold text-stone-50 font-mono">{starter}%</span>
              </div>
              <input
                id="starter"
                type="range"
                min="10"
                max="20"
                value={starter}
                onChange={(e) => setStarter(Number.parseInt(e.target.value))}
                className="w-full h-2 bg-stone-700 rounded-none appearance-none cursor-pointer accent-stone-300"
              />
              <div className="flex justify-between text-xs text-stone-500">
                <span>10%</span>
                <span>20%</span>
              </div>
            </div>

            {/* Salt Concentration */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="salt" className="text-stone-300 font-bold text-sm tracking-wide">
                  SALT CONCENTRATION
                </Label>
                <span className="text-xl font-bold text-stone-50 font-mono">{salt}%</span>
              </div>
              <input
                id="salt"
                type="range"
                min="0"
                max="4"
                step="0.5"
                value={salt}
                onChange={(e) => setSalt(Number.parseFloat(e.target.value))}
                className="w-full h-2 bg-stone-700 rounded-none appearance-none cursor-pointer accent-stone-300"
              />
              <div className="flex justify-between text-xs text-stone-500">
                <span>0%</span>
                <span>4%</span>
              </div>
            </div>

            {/* Reset Button */}
            <Button
              onClick={handleReset}
              className="w-full border-2 border-stone-700 text-stone-50 hover:bg-stone-800 bg-stone-900 font-bold tracking-wide"
            >
              RESET
            </Button>
          </CardContent>
        </Card>

        {/* Results Card */}
        <Card className="border-2 border-stone-800 bg-stone-900 shadow-2xl">
          <CardHeader className="border-b-2 border-stone-800">
            <CardTitle className="text-stone-50 text-xl tracking-wide">INGREDIENTS</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Flour */}
              <div className="border-2 border-stone-700 bg-stone-800 p-4">
                <p className="text-xs font-bold text-stone-400 tracking-widest uppercase">Flour</p>
                <p className="mt-3 text-3xl font-bold text-stone-50 font-mono">{totalFlour.toFixed(0)}</p>
                <p className="text-xs text-stone-500 mt-2">grams</p>
              </div>

              {/* Water */}
              <div className="border-2 border-stone-700 bg-stone-800 p-4">
                <p className="text-xs font-bold text-stone-400 tracking-widest uppercase">Water</p>
                <p className="mt-3 text-3xl font-bold text-stone-50 font-mono">{totalWater.toFixed(1)}</p>
                <p className="text-xs text-stone-500 mt-2">grams</p>
              </div>

              {/* Sourdough Starter */}
              <div className="border-2 border-stone-700 bg-stone-800 p-4">
                <p className="text-xs font-bold text-stone-400 tracking-widest uppercase">Starter</p>
                <p className="mt-3 text-3xl font-bold text-stone-50 font-mono">{totalStarter.toFixed(1)}</p>
                <p className="text-xs text-stone-500 mt-2">grams</p>
              </div>

              {/* Salt */}
              <div className="border-2 border-stone-700 bg-stone-800 p-4">
                <p className="text-xs font-bold text-stone-400 tracking-widest uppercase">Salt</p>
                <p className="mt-3 text-3xl font-bold text-stone-50 font-mono">{totalSalt.toFixed(1)}</p>
                <p className="text-xs text-stone-500 mt-2">grams</p>
              </div>
            </div>

            {/* Summary */}
            <div className="mt-6 border-l-4 border-stone-700 bg-stone-800 p-4">
              <p className="text-stone-200 font-semibold font-mono text-sm leading-relaxed">
                You need {totalFlour.toFixed(0)} grams of flour, {totalWater.toFixed(1)} grams of water,{" "}
                {totalStarter.toFixed(1)} grams of sourdough starter, and {totalSalt.toFixed(1)} grams of salt.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
