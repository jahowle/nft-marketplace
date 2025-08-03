"use client"

import { useAccount } from "wagmi"
import { useState, useEffect } from "react"
import RecentlyListedNFTs from "@/components/RecentlyListed"

export default function Home() {
    const { isConnected, address } = useAccount()

    const [isComplianceApproved, setIsComplianceApproved] = useState(false)

    useEffect(() => {
        if (address) {
            checkCompliance()
        }
    }, [address])

    async function checkCompliance() {
        if (!address) return
        const response = await fetch("/api/compliance", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ address }),
        })
        const result = await response.json()
        setIsComplianceApproved(result.success && result.isApproved)
        console.log(result)
    }

    return (
        <main>
            {!isConnected ? (
                <div className="flex items-center justify-center p-4 md:p-6 xl:p-8">
                    Please connect a wallet
                </div>
            ) : isComplianceApproved ? (
                <div className="flex items-center justify-center p-4 md:p-6 xl:p-8">
                    <RecentlyListedNFTs />
                </div>
            ) : (
                <div className="flex items-center justify-center p-4 md:p-6 xl:p-8">
                    Compliance Check Failed
                </div>
            )}
        </main>
    )
}
