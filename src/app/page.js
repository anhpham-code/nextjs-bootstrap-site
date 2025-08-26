export default function Home() {
  return (
    <main className="container py-5">
      <h1 className="mb-4">Hello Bootstrap + Next.js</h1>
      <button type="button" className="btn">
        Base class
      </button>
      <button type="button" class="btn btn-primary">
        Primary
      </button>
      <button type="button" class="btn btn-secondary">
        Secondary
      </button>
      <button type="button" class="btn btn-success">
        Success
      </button>
      <button type="button" class="btn btn-danger">
        Danger
      </button>
      <button type="button" class="btn btn-warning">
        Warning
      </button>
      <button type="button" class="btn btn-info">
        Info
      </button>
      <button type="button" class="btn btn-light">
        Light
      </button>
      <button type="button" class="btn btn-dark">
        Dark
      </button>

      <button type="button" class="btn btn-link">
        Link
      </button>
      <button
        className="btn btn-primary"
        data-bs-toggle="modal"
        data-bs-target="#demoModal"
      >
        Open Modal
      </button>

      <div
        className="modal fade"
        id="demoModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Demo</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">Bootstrap JS hoạt động OK!</div>
          </div>
        </div>
      </div>
    </main>
  );
}
