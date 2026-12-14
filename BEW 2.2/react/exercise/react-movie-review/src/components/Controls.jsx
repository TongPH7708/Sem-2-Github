const Controls = () => {
    return(
        <div>
            <h2>Control</h2>
            <label>Sort</label>
            <select
                onChange={(e) => setInputValue(e.target.value)}>
                    <option value="Newest First">Created (Newest First)</option>
                    <option value="Oldest First">Created (Oldest First)</option>
            </select>
            
            <div>
                <h3>Watched</h3>
                <div>
                    <button type="radio"></button>
                    <h2>All</h2>
                </div>
                <div>
                    <button type="radio"></button>
                    <h2>Watched</h2>
                </div>
                <div>
                    <button type="radio"></button>
                    <h2>Unwatched</h2>
                </div>
            </div>

            <div>
                
            </div>

        </div>
    )
}