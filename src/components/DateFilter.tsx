import React from 'react'

interface DateFilterProps {
    startDate: string
    endDate: string
    setStartDate: (date: string) => void
    setEndDate: (date: string) => void
}

const DateFilter: React.FC<DateFilterProps> = ({ startDate, endDate, setStartDate, setEndDate }) => {
    return (
        <div className="flex space-x-4 mb-4">
            <div>
                <label className="block text-gray-700 mb-1">Desde</label>
                <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2"
                />
            </div>
            <div>
                <label className="block text-gray-700 mb-1">Hasta</label>
                <input
                    type="date"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2"
                />
            </div>
        </div>
    )
}

export default DateFilter