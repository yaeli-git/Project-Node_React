//טופס לשימוש באזור הניהול
import React, { useState, useEffect, useRef } from 'react';
import { classNames } from 'primereact/utils';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { FileUpload } from 'primereact/fileupload';
import { Rating } from 'primereact/rating';
import { Toolbar } from 'primereact/toolbar';
import { InputTextarea } from 'primereact/inputtextarea';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { RadioButton } from 'primereact/radiobutton';
import { InputNumber } from 'primereact/inputnumber';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Tag } from 'primereact/tag';
import axios from 'axios';
export default function ProductsDemo() {
    let emptyProduct = {
        id: null,
        name: '',
        img: null,
        discreption: '',
        category: null,
        price: 0,
        codeProduct: 0,
        // quantity: 0,
        // rating: 0,
        // inventoryStatus: 'INSTOCK'
    };
    const [products, setProducts] = useState(null);
    const [productDialog, setProductDialog] = useState(false);
    const [deleteProductDialog, setDeleteProductDialog] = useState(false);
    const [deleteProductsDialog, setDeleteProductsDialog] = useState(false);
    const [product, setProduct] = useState(emptyProduct);
    const [selectedProducts, setSelectedProducts] = useState(null);
    const [submitted, setSubmitted] = useState(false);
    const [globalFilter, setGlobalFilter] = useState(null);
    const toast = useRef(null);
    const dt = useRef(null);


    //

    useEffect(() => {
        const fetchProducts = async () => {
            const token = localStorage.getItem("token");
            const res = await axios.get('http://localhost:5001/api/Product', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProducts(res.data)
        };
        fetchProducts()
    }, []);

    const formatCurrency = (value) => {
        return value.toLocaleString('en-US', { style: 'currency', currency: 'ILS' })
    };

    const openNew = () => {
        setProduct(emptyProduct)
        setSubmitted(false)
        setProductDialog(true)
    };

    const hideDialog = () => {
        setSubmitted(false)
        setProductDialog(false)
    };

    const hideDeleteProductDialog = () => {
        setDeleteProductDialog(false)
    };

    const hideDeleteProductsDialog = () => {
        setDeleteProductsDialog(false);
    };


    const saveProduct = async () => {
        setSubmitted(true);

        if (product.name.trim()) {
            const token = localStorage.getItem("token")

            if (product._id) {
                // עדכון מוצר קיים
                await axios.put(`http://localhost:5001/api/Product/${product._id}`, product, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                toast.current.show({ severity: 'success', summary: 'עודכן', detail: 'המוצר עודכן בהצלחה', life: 3000 });
            } else {
                // יצירת מוצר חדש
                const res = await axios.post('http://localhost:5001/api/Product', product, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                toast.current.show({ severity: 'success', summary: 'נוצר', detail: 'מוצר חדש נוצר', life: 3000 });
            }

            // רענון המוצרים
            const res = await axios.get('http://localhost:5001/api/Product', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProducts(res.data)

            setProductDialog(false)
            setProduct(emptyProduct)
        }
    };


    const editProduct = (product) => {
        setProduct({ ...product })
        setProductDialog(true)
    };

    const confirmDeleteProduct = (product) => {
        setProduct(product);
        setDeleteProductDialog(true)
    };

    const deleteProduct = async () => {
        const token = localStorage.getItem("token")
        await axios.delete(`http://localhost:5001/api/Product/${product._id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        toast.current.show({ severity: 'success', summary: 'נמחק', detail: 'המוצר נמחק בהצלחה', life: 3000 });

        const res = await axios.get('http://localhost:5001/api/Product', {
            headers: { Authorization: `Bearer ${token}` }
        });
        setProducts(res.data)

        setDeleteProductDialog(false)
        setProduct(emptyProduct)
    };


    //

    const findIndexById = (id) => {
        let index = -1;

        for (let i = 0; i < products.length; i++) {
            if (products[i].id === id) {
                index = i;
                break;
            }
        }

        return index;
    };

    const createId = () => {
        let id = '';
        let chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

        for (let i = 0; i < 5; i++) {
            id += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        return id;
    };

    const exportCSV = () => {
        dt.current.exportCSV();
    };

    const confirmDeleteSelected = () => {
        setDeleteProductsDialog(true);
    };
    const deleteSelectedProducts = async () => {
        const token = localStorage.getItem("token");

        try {
            await Promise.all(
                selectedProducts.map((product) =>
                    axios.delete(`http://localhost:5001/api/Product/${product._id}`, {
                        headers: { Authorization: `Bearer ${token}` }
                    })
                )
            );

            toast.current.show({
                severity: 'success',
                summary: 'נמחקו',
                detail: 'המוצרים נמחקו בהצלחה',
                life: 3000
            });

            const res = await axios.get('http://localhost:5001/api/Product', {
                headers: { Authorization: `Bearer ${token}` }
            });

            setProducts(res.data)
            setSelectedProducts(null)
            setDeleteProductsDialog(false)
        } catch (error) {
            console.error("שגיאה במחיקת מוצרים:", error)
            toast.current.show({
                severity: 'error',
                summary: 'שגיאה',
                detail: 'אירעה שגיאה במחיקת המוצרים',
                life: 3000
            });
        }
    };


    //

    const onCategoryChange = (e) => {
        let _product = { ...product }

        _product['category'] = e.value
        setProduct(_product)
    };

    const onInputChange = (e, name) => {
        const val = (e.target && e.target.value) || '';
        let _product = { ...product }

        _product[`${name}`] = val

        setProduct(_product)
    };

    const onInputNumberChange = (e, name) => {
        const val = e.value || 0;
        let _product = { ...product }

        _product[`${name}`] = val

        setProduct(_product);
    };

    const leftToolbarTemplate = () => {
        return (
            <div className="flex flex-wrap gap-2">
                <Button label="New" icon="pi pi-plus" severity="success" onClick={openNew} />
                <Button label="Delete" icon="pi pi-trash" severity="danger" onClick={confirmDeleteSelected} disabled={!selectedProducts || !selectedProducts.length} />
            </div>
        );
    };

    const rightToolbarTemplate = () => {
        return <Button label="Export" icon="pi pi-upload" className="p-button-help" onClick={exportCSV} />
    };

    const imageBodyTemplate = (rowData) => {
        return <img src={rowData.img} alt={rowData.img} className="shadow-2 border-round" style={{ width: '64px' }} />
    };

    const priceBodyTemplate = (rowData) => {
        return formatCurrency(rowData.price)
    };

    const ratingBodyTemplate = (rowData) => {
        return <Rating value={rowData.rating} readOnly cancel={false} />;
    };

    const statusBodyTemplate = (rowData) => {
        return <Tag value={rowData.inventoryStatus} severity={getSeverity(rowData)}></Tag>;
    };

    const actionBodyTemplate = (rowData) => {
        return (
            <React.Fragment>
                <Button icon="pi pi-pencil" rounded outlined className="mr-2" onClick={() => editProduct(rowData)} />
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDeleteProduct(rowData)} />
            </React.Fragment>
        );
    };

    const getSeverity = (product) => {
        switch (product.inventoryStatus) {
            case 'INSTOCK':
                return 'success';

            case 'LOWSTOCK':
                return 'warning';

            case 'OUTOFSTOCK':
                return 'danger';

            default:
                return null;
        }
    };

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">Manage Products</h4>
            <IconField iconPosition="left">
                <InputIcon className="pi pi-search" />
                <InputText type="search" onInput={(e) => setGlobalFilter(e.target.value)} placeholder="Search..." />
            </IconField>
        </div>
    );
    const productDialogFooter = (
        <React.Fragment>
            <Button label="Cancel" icon="pi pi-times" outlined onClick={hideDialog} />
            <Button label="Save" icon="pi pi-check" onClick={saveProduct} />
        </React.Fragment>
    );
    const deleteProductDialogFooter = (
        <React.Fragment>
            <Button label="No" icon="pi pi-times" outlined onClick={hideDeleteProductDialog} />
            <Button label="Yes" icon="pi pi-check" severity="danger" onClick={deleteProduct} />
        </React.Fragment>
    );
    const deleteProductsDialogFooter = (
        <React.Fragment>
            <Button label="No" icon="pi pi-times" outlined onClick={hideDeleteProductsDialog} />
            <Button label="Yes" icon="pi pi-check" severity="danger" onClick={deleteSelectedProducts} />
        </React.Fragment>
    );

    return (
        <div>
            <Toast ref={toast} />
            <div className="card">
                <Toolbar className="mb-4" left={leftToolbarTemplate} right={rightToolbarTemplate}></Toolbar>

                <DataTable ref={dt} value={products} selection={selectedProducts} onSelectionChange={(e) => setSelectedProducts(e.value)}
                    dataKey="_id" paginator rows={10} rowsPerPageOptions={[5, 10, 25]}
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products" globalFilter={globalFilter} header={header}>
                    <Column selectionMode="multiple" exportable={false}></Column>
                    <Column field="codeProduct" header="Code" sortable style={{ minWidth: '12rem' }}></Column>
                    <Column field="name" header="Name" sortable style={{ minWidth: '16rem' }}></Column>
                    <Column field="image" header="Image" body={imageBodyTemplate}></Column>
                    <Column field="price" header="Price" body={priceBodyTemplate} sortable style={{ minWidth: '8rem' }}></Column>
                    <Column field="category" header="Category" sortable style={{ minWidth: '10rem' }}></Column>
                    <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                </DataTable>
            </div>

            <Dialog visible={productDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Product Details" modal className="p-fluid" footer={productDialogFooter} onHide={hideDialog}>
                {product.img && <img src={product.img} alt={product.name} className="product-image block m-auto pb-3" />}
                <div className="field">
                    <label htmlFor="name" className="font-bold">
                        Name
                    </label>
                    <InputText id="name" value={product.name} onChange={(e) => onInputChange(e, 'name')} required autoFocus className={classNames({ 'p-invalid': submitted && !product.name })} />
                    {submitted && !product.name && <small className="p-error">Name is required.</small>}
                </div>
                <div className="field">
                    <label htmlFor="codeProduct" className="font-bold">
                        Product Code
                    </label>
                    <InputText
                        id="codeProduct"
                        value={product.codeProduct}
                        onChange={(e) => onInputChange(e, 'codeProduct')}
                        required
                        className={classNames({ 'p-invalid': submitted && !product.codeProduct })}
                    />
                    {submitted && !product.codeProduct && <small className="p-error">Product code is required.</small>}
                </div>
                <div className="field">
                    <label htmlFor="img" className="font-bold">
                        Image URL
                    </label>
                    <InputText
                        id="img"
                        value={product.img}
                        onChange={(e) => onInputChange(e, 'img')}
                        required
                        className={classNames({ 'p-invalid': submitted && !product.img })}
                    />
                    {submitted && !product.img && <small className="p-error">Image URL is required.</small>}
                </div>

                <div className="field">
                    <label htmlFor="discreption" className="font-bold">
                        Description
                    </label>
                    <InputTextarea id="discreption" value={product.discreption} onChange={(e) => onInputChange(e, 'discreption')} required rows={3} cols={20} />
                </div>

                <div className="field">
                    <label className="mb-3 font-bold">Category</label>
                    <div className="formgrid grid">
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category1" name="category" value="Drinks" onChange={onCategoryChange} checked={product.category === 'Drinks'} />
                            <label htmlFor="category1">Drinks</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category2" name="category" value="Vegan" onChange={onCategoryChange} checked={product.category === 'Vegan'} />
                            <label htmlFor="category2">Vegan</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category3" name="category" value="Quiches and Pastas" onChange={onCategoryChange} checked={product.category === 'Quiches and Pastas'} />
                            <label htmlFor="category3">Quiches and Pastas</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category4" name="category" value="Savory" onChange={onCategoryChange} checked={product.category === 'Savory'} />
                            <label htmlFor="category4">Savory</label>
                        </div>                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category5" name="category" value="Salads Vegetables and Fruits" onChange={onCategoryChange} checked={product.category === 'Salads Vegetables and Fruits'} />
                            <label htmlFor="category5">Salads Vegetables and Fruits</label>
                        </div>                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category6" name="category" value="Sweet" onChange={onCategoryChange} checked={product.category === 'Sweet'} />
                            <label htmlFor="category6">Sweet</label>
                        </div>                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category7" name="category" value="Hosting Tools" onChange={onCategoryChange} checked={product.category === 'Hosting Tools'} />
                            <label htmlFor="category7">Hosting Tools</label>
                        </div>                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category8" name="category" value="Specials & Holidays" onChange={onCategoryChange} checked={product.category === 'Specials & Holidays'} />
                            <label htmlFor="category8">Specials & Holidays</label>
                        </div>
                    </div>
                </div>

                <div className="formgrid grid">
                    <div className="field col">
                        <label htmlFor="price" className="font-bold">
                            Price
                        </label>
                        <InputNumber id="price" value={product.price} onValueChange={(e) => onInputNumberChange(e, 'price')} mode="currency" currency="ILS" locale="en-US" />
                    </div>
                </div>
            </Dialog>

            <Dialog visible={deleteProductDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Confirm" modal footer={deleteProductDialogFooter} onHide={hideDeleteProductDialog}>
                <div className="confirmation-content">
                    <i className="pi pi-exclamation-triangle mr-3" style={{ fontSize: '2rem' }} />
                    {product && (
                        <span>
                            Are you sure you want to delete <b>{product.name}</b>?
                        </span>
                    )}
                </div>
            </Dialog>

            <Dialog visible={deleteProductsDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Confirm" modal footer={deleteProductsDialogFooter} onHide={hideDeleteProductsDialog}>
                <div className="confirmation-content">
                    <i className="pi pi-exclamation-triangle mr-3" style={{ fontSize: '2rem' }} />
                    {product && <span>Are you sure you want to delete the selected products?</span>}
                </div>
            </Dialog>
        </div>
    );
}
