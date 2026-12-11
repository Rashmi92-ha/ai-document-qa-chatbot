function SourceReferences({ sources }) {
  return (
    <div className="mt-4 border-t border-slate-300 pt-4">
      <h3 className="text-sm font-semibold text-slate-700 mb-3">
        Source References
      </h3>

      <div className="grid gap-3">
        {sources.map((source, index) => (
          <div
            key={`${source.fileName}-${source.chunkIndex}-${index}`}
            className="bg-white border border-slate-200 rounded-lg p-3"
          >
            <p className="text-sm font-medium text-slate-800 break-all">
              {source.fileName}
            </p>

            <div className="flex flex-wrap gap-4 mt-2 text-xs text-slate-500">
              <span>Chunk: {source.chunkIndex}</span>

              <span>
                Relevance:{" "}
                {typeof source.score === "number"
                  ? source.score.toFixed(3)
                  : "N/A"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SourceReferences;
