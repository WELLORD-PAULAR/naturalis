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
templateUrl: './relief-distribution.html',
styleUrls: ['./relief-distribution.css']
})
export class ReliefDistribution {
title = signal('Relief Distributions');

date = signal('');
barangay = signal('');
numberOfFamilies = signal(0);
reliefItems = signal('');
distributedBy = signal('');

distributions: any[] = [];

constructor(private firestore: Firestore) {
const distributionsCollection = collection(this.firestore, 'relief-distributions');
collectionData(distributionsCollection, { idField: 'id' })
.subscribe(data => {
this.distributions = data; // Assign to array so Angular detects changes
});
}
addDistribution() {
const date = this.date();
const barangay = this.barangay();
const numberOfFamilies = this.numberOfFamilies();
const reliefItems = this.reliefItems();
const distributedBy = this.distributedBy();
if (date && barangay && numberOfFamilies && reliefItems && distributedBy) {
const distributionsCollection = collection(this.firestore, 'relief-distributions');
addDoc(distributionsCollection, { date, barangay, numberOfFamilies, reliefItems, distributedBy });
this.date.set('');
this.barangay.set('');
this.numberOfFamilies.set(0);
this.reliefItems.set('');
this.distributedBy.set('');
}
}
removeDistribution(id: string) {
const distributionDoc = doc(this.firestore, `relief-distributions/${id}`);
deleteDoc(distributionDoc);
}
updateDistribution(id: string, newDate: string, newBarangay: string, newNumberOfFamilies: number, newReliefItems: string, newDistributedBy: string) {
const distributionDoc = doc(this.firestore, `relief-distributions/${id}`);
updateDoc(distributionDoc, { date: newDate, barangay: newBarangay, numberOfFamilies: newNumberOfFamilies, reliefItems: newReliefItems, distributedBy: newDistributedBy });
}

}
