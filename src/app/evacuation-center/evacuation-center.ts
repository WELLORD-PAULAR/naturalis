import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
import { Observable } from 'rxjs';
import { user } from '@angular/fire/auth';


@Component({
selector: 'app-root',
standalone: true,
imports: [CommonModule, FormsModule],
templateUrl: './evacuation-center.html',
styleUrls: ['./evacuation-center.css']
})
export class EvacuationCenter {
title = signal('Evacuation Center Status');

centerName = signal('');
barangay = signal('');
capacity = signal<number | null>(null);
currentPopulation = signal<number | null>(null);
status = signal('');

centers: any[] = [];

constructor(private firestore: Firestore) {
const centersCollection = collection(this.firestore, 'evacuation-centers');
collectionData(centersCollection, { idField: 'id' })
.subscribe(data => {
this.centers = data; // Assign to array so Angular detects changes
});
}
addCenter() {
const name = this.centerName();
const brgy = this.barangay();
const cap = this.capacity();
const currPop = this.currentPopulation();
const stat = this.status();
if (name && brgy && cap !== null && currPop !== null && stat) {
const centersCollection = collection(this.firestore, 'evacuation-centers');
addDoc(centersCollection, { name, barangay: brgy, capacity: cap, currentPopulation: currPop, status: stat });
this.centerName.set('');
this.barangay.set('');
this.capacity.set(null);
this.currentPopulation.set(null);
this.status.set('');
}
}
deleteCenter(id: string) {
const centerDoc = doc(this.firestore, `evacuation-centers/${id}`);
deleteDoc(centerDoc);
}
updateCenter(id: string, newName: string, newBarangay: string, newCapacity: number, newCurrentPopulation: number, newStatus: string) {
const centerDoc = doc(this.firestore, `evacuation-centers/${id}`);
updateDoc(centerDoc, { name: newName, barangay: newBarangay, capacity: newCapacity, currentPopulation: newCurrentPopulation, status: newStatus });
}
}
